// Verifica a resposta a um passo e encontra os erros comuns que ela revela.
// Não mexe na página: recebe dados e devolve um resultado (fácil de testar).
import type { CollectionEntry } from 'astro:content';

export type Passo = CollectionEntry<'desafios'>['data']['passos'][number];
type Erro = Passo['erros'][number];

// escolha → id da opção; numero → valor; associar → { item: opção }
export type Resposta = string | number | Record<string, string>;

export interface Resultado {
  correto: boolean;
  certos?: number; // associar: quantos itens certos
  total?: number;
  porItem?: Record<string, boolean>;
  mensagens: string[]; // mensagens dos erros comuns encontrados
  conceitos: string[]; // conceitos errados (vão para o perfil)
}

const lista = (v: string | string[]) => (Array.isArray(v) ? v : [v]);

function corresponde(erro: Erro, passo: Passo, resposta: Resposta, errados: Set<string>): boolean {
  const q = erro.quando;

  if (passo.tipo === 'escolha') {
    return q.escolheu !== undefined && lista(q.escolheu).includes(resposta as string);
  }

  if (passo.tipo === 'numero') {
    const v = resposta as number;
    return q.entre !== undefined && v >= q.entre[0] && v <= q.entre[1];
  }

  // associar: as condições presentes têm de se verificar todas.
  const r = resposta as Record<string, string>;
  let algumaCondicao = false;

  if (q.diferentes) {
    algumaCondicao = true;
    if (new Set(q.diferentes.map((id) => r[id])).size <= 1) return false;
  }

  const alvo = q.item ? [q.item] : q.itens;
  if (alvo) {
    algumaCondicao = true;
    const encontrados = alvo.filter(
      (id) => errados.has(id) && (q.escolheu === undefined || lista(q.escolheu).includes(r[id])),
    );
    if (encontrados.length === 0) return false;
  }

  return algumaCondicao;
}

export function verificarPasso(passo: Passo, resposta: Resposta): Resultado {
  let correto: boolean;
  let extra: Partial<Resultado> = {};
  const errados = new Set<string>();

  if (passo.tipo === 'escolha') {
    correto = resposta === passo.resposta;
  } else if (passo.tipo === 'numero') {
    correto = Math.abs((resposta as number) - passo.resposta.valor) <= passo.resposta.tolerancia;
  } else {
    const r = resposta as Record<string, string>;
    const porItem: Record<string, boolean> = {};
    for (const it of passo.itens) {
      porItem[it.id] = r[it.id] === passo.resposta[it.id];
      if (!porItem[it.id]) errados.add(it.id);
    }
    const certos = passo.itens.length - errados.size;
    correto = errados.size === 0;
    extra = { porItem, certos, total: passo.itens.length };
  }

  if (correto) return { correto, ...extra, mensagens: [], conceitos: [] };

  const encontrados = passo.erros.filter((e) => corresponde(e, passo, resposta, errados));
  return {
    correto,
    ...extra,
    mensagens: [...new Set(encontrados.map((e) => e.mensagem))],
    conceitos: [...new Set(encontrados.map((e) => e.conceito_errado))],
  };
}

// Estrelas: começa com 3, cada dica custa uma, mínimo 1.
// Ver a resolução de um passo deixa o desafio com 0 estrelas (concluído com ajuda).
export function calcularEstrelas(dicasUsadas: number, resolucoesVistas = 0): number {
  if (resolucoesVistas > 0) return 0;
  return Math.max(1, 3 - dicasUsadas);
}

// A resposta certa de um passo, em texto (para quando o aluno vê a resolução).
export function textoDaResposta(passo: Passo): string {
  if (passo.tipo === 'escolha') return passo.opcoes.find((o) => o.id === passo.resposta)?.texto ?? '';
  if (passo.tipo === 'numero') {
    const { valor, unidade } = passo.resposta;
    return `${String(valor).replace('.', ',')}${unidade ? ` ${unidade}` : ''}`;
  }
  const nomeOpcao = (id: string) => passo.opcoes.find((o) => o.id === id)?.texto ?? id;
  return passo.itens.map((it) => `${it.rotulo} → ${nomeOpcao(passo.resposta[it.id])}`).join('; ');
}
