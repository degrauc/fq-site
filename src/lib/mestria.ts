// Calcula, a partir das tentativas guardadas, quanto o aluno domina cada competência.
//
// Regras (simples de explicar a alunos, pais e professores):
// - cada passo resolvido vale 100% se for à primeira e sem dicas;
//   cada resposta errada tira 25% e cada dica tira 15% (mínimo 20%);
// - um passo começado e não resolvido, ou em que se viu a resolução, vale 0%;
// - os passos mais recentes contam mais (cada passo anterior pesa 85% do seguinte).
import type { Tentativa } from './progresso';

export type Nivel = 'dominada' | 'a-caminho' | 'a-treinar';

export interface Mestria {
  competencia: string;
  valor: number; // 0–100
  passos: number; // passos tentados nesta competência
  nivel: Nivel;
}

interface Resolucao {
  competencia: string;
  pontos: number; // 0–1
}

// Junta as tentativas de cada vez que o aluno fez um passo (até acertar).
function resolucoes(tentativas: Tentativa[]): Resolucao[] {
  const abertas = new Map<string, { competencia: string; erros: number }>();
  const feitas: Resolucao[] = [];

  for (const t of tentativas) {
    const chave = `${t.desafio}|${t.passo}`;
    const atual = abertas.get(chave) ?? { competencia: t.competencia, erros: 0 };
    if (t.resolucao_vista) {
      feitas.push({ competencia: t.competencia, pontos: 0 });
      abertas.delete(chave);
    } else if (t.correto) {
      feitas.push({ competencia: t.competencia, pontos: Math.max(0.2, 1 - 0.25 * atual.erros - 0.15 * t.dicas) });
      abertas.delete(chave);
    } else {
      atual.erros++;
      abertas.set(chave, atual);
    }
  }
  // Passos começados com erros e não resolvidos.
  for (const a of abertas.values()) feitas.push({ competencia: a.competencia, pontos: 0 });
  return feitas;
}

export function nivelDe(valor: number): Nivel {
  return valor >= 75 ? 'dominada' : valor >= 40 ? 'a-caminho' : 'a-treinar';
}

export function calcularMestria(tentativas: Tentativa[]): Map<string, Mestria> {
  const porCompetencia = new Map<string, number[]>();
  for (const r of resolucoes(tentativas)) {
    porCompetencia.set(r.competencia, [...(porCompetencia.get(r.competencia) ?? []), r.pontos]);
  }

  const resultado = new Map<string, Mestria>();
  for (const [competencia, pontos] of porCompetencia) {
    let soma = 0;
    let pesos = 0;
    pontos.forEach((p, i) => {
      const peso = 0.85 ** (pontos.length - 1 - i); // o mais recente pesa 1
      soma += p * peso;
      pesos += peso;
    });
    const valor = Math.round((soma / pesos) * 100);
    resultado.set(competencia, { competencia, valor, passos: pontos.length, nivel: nivelDe(valor) });
  }
  return resultado;
}

// Conceitos errados mais frequentes (cada tentativa conta uma vez por conceito).
export function errosFrequentes(tentativas: Tentativa[]): { conceito: string; vezes: number }[] {
  const contagem = new Map<string, number>();
  for (const t of tentativas) {
    for (const c of t.conceitos_errados) contagem.set(c, (contagem.get(c) ?? 0) + 1);
  }
  return [...contagem]
    .map(([conceito, vezes]) => ({ conceito, vezes }))
    .sort((a, b) => b.vezes - a.vezes);
}

// Percentagem de passos resolvidos à primeira tentativa.
export function aPrimeira(tentativas: Tentativa[]): number | null {
  const primeiras = new Map<string, boolean>();
  for (const t of tentativas) {
    const chave = `${t.desafio}|${t.passo}`;
    if (!primeiras.has(chave)) primeiras.set(chave, t.correto);
  }
  if (primeiras.size === 0) return null;
  return Math.round(([...primeiras.values()].filter(Boolean).length / primeiras.size) * 100);
}
