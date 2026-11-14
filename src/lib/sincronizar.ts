// Copia o progresso entre este browser e a conta do aluno (só com sessão iniciada).
//
// - Ao entrar (e uma vez por página): envia o que falta na conta e traz o que falta aqui.
//   Assim o progresso feito sem conta passa para a conta, e o de outro dispositivo aparece aqui.
// - Depois, cada resposta, conclusão ou "Apagar progresso" é enviada logo
//   (src/lib/progresso.ts anuncia-as com o evento "degrau:progresso").
// - Se o progresso deste browser for de outra conta (computador partilhado), não se mistura:
//   é esquecido aqui e substituído pelo da conta que entrou.

import type { User } from '@supabase/supabase-js';
import { supabase, lerDono, definirDono } from './conta';
import {
  lerProgresso,
  juntarProgresso,
  esquecerProgressoLocal,
  EVENTO_PROGRESSO,
  type MudancaProgresso,
  type Tentativa,
  type Conclusao,
} from './progresso';

export const EVENTO_SINCRONIZADO = 'degrau:sincronizado';

const linhaTentativa = (aluno: string, t: Tentativa) => ({
  aluno_id: aluno,
  desafio: t.desafio,
  passo: t.passo,
  competencia: t.competencia,
  correto: t.correto,
  dicas: t.dicas,
  conceitos_errados: t.conceitos_errados ?? [],
  resolucao_vista: t.resolucao_vista ?? false,
  quando: t.quando,
});

async function enviarTentativas(aluno: string, ts: Tentativa[]) {
  for (let i = 0; i < ts.length; i += 500) {
    const { error } = await supabase()
      .from('tentativas')
      .upsert(ts.slice(i, i + 500).map((t) => linhaTentativa(aluno, t)), {
        onConflict: 'aluno_id,desafio,passo,quando',
        ignoreDuplicates: true,
      });
    if (error) throw error;
  }
}

async function enviarConclusoes(aluno: string, cs: [string, Conclusao][]) {
  if (!cs.length) return;
  const { error } = await supabase()
    .from('desafios_concluidos')
    .upsert(cs.map(([desafio, c]) => ({ aluno_id: aluno, desafio, estrelas: c.estrelas, quando: c.quando })), {
      onConflict: 'aluno_id,desafio',
    });
  if (error) throw error;
}

async function trazerDaConta(): Promise<{ tentativas: Tentativa[]; concluidos: Record<string, Conclusao> }> {
  const tentativas: Tentativa[] = [];
  for (let de = 0; ; de += 1000) {
    const { data, error } = await supabase()
      .from('tentativas')
      .select('desafio, passo, competencia, correto, dicas, conceitos_errados, resolucao_vista, quando')
      .order('quando')
      .range(de, de + 999);
    if (error) throw error;
    for (const r of data ?? []) {
      tentativas.push({
        desafio: r.desafio,
        passo: r.passo,
        competencia: r.competencia,
        correto: r.correto,
        dicas: r.dicas,
        conceitos_errados: r.conceitos_errados ?? [],
        ...(r.resolucao_vista ? { resolucao_vista: true } : {}),
        quando: new Date(r.quando).toISOString(),
      });
    }
    if (!data || data.length < 1000) break;
  }
  const { data, error } = await supabase().from('desafios_concluidos').select('desafio, estrelas, quando');
  if (error) throw error;
  const concluidos: Record<string, Conclusao> = {};
  for (const r of data ?? []) concluidos[r.desafio] = { estrelas: r.estrelas, quando: new Date(r.quando).toISOString() };
  return { tentativas, concluidos };
}

// Sincronização completa. Devolve true se o progresso deste browser mudou
// (a página pode então voltar a desenhar-se).
export async function sincronizar(u: User): Promise<boolean> {
  const dono = lerDono();
  if (dono && dono !== u.id) esquecerProgressoLocal();

  const daConta = await trazerDaConta();
  const local = lerProgresso();

  // Enviar o que a conta ainda não tem.
  const naConta = new Set(daConta.tentativas.map((t) => `${t.desafio}|${t.passo}|${Date.parse(t.quando)}`));
  await enviarTentativas(u.id, local.tentativas.filter((t) => !naConta.has(`${t.desafio}|${t.passo}|${Date.parse(t.quando)}`)));
  await enviarConclusoes(
    u.id,
    Object.entries(local.concluidos).filter(([d, c]) => !daConta.concluidos[d] || c.estrelas > daConta.concluidos[d].estrelas),
  );
  definirDono(u.id);

  // Trazer o que falta aqui.
  return juntarProgresso(daConta.tentativas, daConta.concluidos);
}

// Envia cada mudança logo que acontece. Se falhar (sem internet), a próxima
// sincronização completa apanha-a.
export function enviarMudancas(u: User) {
  window.addEventListener(EVENTO_PROGRESSO, async (ev) => {
    const m = (ev as CustomEvent<MudancaProgresso>).detail;
    try {
      if (m.tipo === 'tentativa') await enviarTentativas(u.id, [m.tentativa]);
      else if (m.tipo === 'conclusao') await enviarConclusoes(u.id, [[m.desafio, m.conclusao]]);
      else if (m.tipo === 'apagado') {
        await supabase().from('tentativas').delete().eq('aluno_id', u.id);
        await supabase().from('desafios_concluidos').delete().eq('aluno_id', u.id);
      }
    } catch {
      /* fica para a próxima sincronização */
    }
  });
}
