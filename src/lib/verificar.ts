// Verifica a resposta a um passo e encontra os erros comuns que ela revela.
// Não mexe na página: recebe dados e devolve um resultado (fácil de testar).
import type { CollectionEntry } from 'astro:content';

export type Passo = CollectionEntry<'desafios'>['data']['passos'][number];
type Erro = Passo['erros'][number];

// escolha → id da opção; numero → valor; associar → { item: opção };
// orbitais → conteúdo de cada caixa, por subnível (por ex. [["↑↓"], ["↑↓"], ["↑", "↑", ""]])
export type Resposta = string | number | Record<string, string> | string[][];

type PassoOrbitais = Extract<Passo, { tipo: 'orbitais' }>;
export type PassoFotao = Extract<Passo, { tipo: 'fotao' }>;

// O que um fotão de energia E faz a um eletrão no nível "inicial":
// - absorvido: E corresponde (com uma pequena margem) à diferença para um nível superior;
// - ionizado: E chega para remover o eletrão; o excesso fica como energia cinética;
// - nao-absorvido: nenhum dos casos anteriores (a energia é quantizada).
export type ResultadoFotao =
  | { tipo: 'absorvido'; para: number }
  | { tipo: 'ionizado'; ec: number }
  | { tipo: 'nao-absorvido' };

const MARGEM_TRANSICAO = 0.01;

export function resultadoFotao(passo: PassoFotao, energia: number): ResultadoFotao {
  const ei = passo.niveis.find((nv) => nv.n === passo.inicial)!.energia;
  if (energia >= -ei - 1e-9) return { tipo: 'ionizado', ec: Math.max(0, energia + ei) };
  const nivel = passo.niveis.find((nv) => nv.energia > ei && Math.abs(energia - (nv.energia - ei)) <= MARGEM_TRANSICAO);
  return nivel ? { tipo: 'absorvido', para: nivel.n } : { tipo: 'nao-absorvido' };
}

// Energia do fotão que cumpre o objetivo (a mostrada em "Ver resolução").
export function solucaoFotao(passo: PassoFotao): number {
  const energia = (n: number) => passo.niveis.find((nv) => nv.n === n)!.energia;
  const ei = energia(passo.inicial);
  const e = passo.objetivo.tipo === 'excitar' ? energia(passo.objetivo.para) - ei : -ei;
  return Math.round(e * 1000) / 1000;
}

function cumpreObjetivo(passo: PassoFotao, energia: number): boolean {
  const r = resultadoFotao(passo, energia);
  if (passo.objetivo.tipo === 'excitar') return r.tipo === 'absorvido' && r.para === passo.objetivo.para;
  return r.tipo === 'ionizado' && (!passo.objetivo.minimo || r.ec <= passo.objetivo.tolerancia);
}
const contar = (caixa: string) => [...caixa].length;
const indice = (n: number) => String(n).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);

// Arrumação correta: por ordem de energia, um eletrão em cada caixa do subnível
// antes de emparelhar. É a que se mostra em "Ver resolução".
export function solucaoOrbitais(passo: PassoOrbitais): string[][] {
  let resto = passo.eletroes;
  return passo.niveis.map((nv) => {
    const n = Math.min(resto, 2 * nv.caixas);
    resto -= n;
    return Array.from({ length: nv.caixas }, (_, k) => (k < n - nv.caixas ? '↑↓' : k < n ? '↑' : ''));
  });
}

// "1s² 2s² 2p²"
export function configuracaoEletronica(passo: PassoOrbitais): string {
  return solucaoOrbitais(passo)
    .map((caixas, i) => [passo.niveis[i].rotulo, caixas.reduce((s, c) => s + contar(c), 0)] as const)
    .filter(([, n]) => n > 0)
    .map(([rotulo, n]) => `${rotulo}${indice(n)}`)
    .join(' ');
}

// Verifica uma arrumação pelas três regras e diz qual foi quebrada.
function verificarOrbitais(passo: PassoOrbitais, estado: string[][]): Resultado {
  const mensagens: string[] = [];
  const conceitos: string[] = [];
  const porNivel = estado.map((caixas) => caixas.reduce((s, c) => s + contar(c), 0));
  const total = porNivel.reduce((s, n) => s + n, 0);

  if (total !== passo.eletroes) {
    mensagens.push(`Colocaste ${total} ${total === 1 ? 'eletrão' : 'eletrões'}, mas o átomo tem ${passo.eletroes}.`);
    conceitos.push('contagem-eletroes');
  }

  // Pauli: dois eletrões na mesma orbital têm spins opostos.
  const pauli = estado.findIndex((caixas) => caixas.some((c) => c === '↑↑' || c === '↓↓'));
  if (pauli >= 0) {
    mensagens.push(`Na ${passo.niveis[pauli].rotulo} há uma orbital com dois eletrões com o mesmo spin. Numa orbital, dois eletrões têm de ter spins opostos (↑↓): é o **Princípio de Exclusão de Pauli**.`);
    conceitos.push('principio-pauli');
  }

  // Construção: um subnível só recebe eletrões quando os de menor energia estão cheios.
  const porEncher = passo.niveis.findIndex((nv, i) => porNivel[i] < 2 * nv.caixas && porNivel.slice(i + 1).some((n) => n > 0));
  if (porEncher >= 0) {
    const acima = passo.niveis.findIndex((_, j) => j > porEncher && porNivel[j] > 0);
    mensagens.push(`A ${passo.niveis[acima].rotulo} já tem eletrões, mas a ${passo.niveis[porEncher].rotulo}, de menor energia, ainda não está cheia. As orbitais enchem por ordem crescente de energia: é o **Princípio da Construção**.`);
    conceitos.push('principio-construcao');
  }

  // Maximização: em orbitais com a mesma energia, um eletrão em cada antes de emparelhar.
  const emparelhouCedo = estado.findIndex((caixas) => caixas.some((c) => contar(c) === 2) && caixas.some((c) => c === ''));
  if (emparelhouCedo >= 0) {
    mensagens.push(`Na ${passo.niveis[emparelhouCedo].rotulo} há uma orbital com dois eletrões e outra vazia. Em orbitais com a mesma energia, os eletrões ficam primeiro um em cada: é a **maximização do número de eletrões desemparelhados**.`);
    conceitos.push('maximizacao-desemparelhados');
  }

  return { correto: mensagens.length === 0, mensagens, conceitos };
}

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

  if (passo.tipo === 'numero' || passo.tipo === 'fotao') {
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
  // Orbitais: o diagnóstico vem das três regras, não de uma lista de erros.
  if (passo.tipo === 'orbitais') return verificarOrbitais(passo, resposta as string[][]);

  let correto: boolean;
  let extra: Partial<Resultado> = {};
  const errados = new Set<string>();

  if (passo.tipo === 'escolha') {
    correto = resposta === passo.resposta;
  } else if (passo.tipo === 'numero') {
    correto = Math.abs((resposta as number) - passo.resposta.valor) <= passo.resposta.tolerancia;
  } else if (passo.tipo === 'fotao') {
    correto = cumpreObjetivo(passo, resposta as number);
  } else if (passo.tipo === 'associar') {
    const r = resposta as Record<string, string>;
    const porItem: Record<string, boolean> = {};
    for (const it of passo.itens) {
      porItem[it.id] = r[it.id] === passo.resposta[it.id];
      if (!porItem[it.id]) errados.add(it.id);
    }
    const certos = passo.itens.length - errados.size;
    correto = errados.size === 0;
    extra = { porItem, certos, total: passo.itens.length };
  } else {
    correto = false;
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
  if (passo.tipo === 'orbitais') return configuracaoEletronica(passo);
  if (passo.tipo === 'fotao') return `${String(solucaoFotao(passo)).replace('.', ',')} ${passo.unidade}`;
  const nomeOpcao = (id: string) => passo.opcoes.find((o) => o.id === id)?.texto ?? id;
  return passo.itens.map((it) => `${it.rotulo} → ${nomeOpcao(passo.resposta[it.id])}`).join('; ');
}
