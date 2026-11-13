// Lê os mapas de competências (src/data/competencias.json para FQ,
// src/data/competencias-matematica.json para Matemática A) e torna-os fáceis de usar
// no resto do site: uma lista simples e uma pesquisa por id.
import dadosFq from '../data/competencias.json';
import dadosMatematica from '../data/competencias-matematica.json';

export type TipoCompetencia = 'conceito' | 'calculo' | 'laboratorial';
export type Componente = 'fisica' | 'quimica' | 'matematica';
export type Ano = 10 | 11 | 12;
// A disciplina é o que aparece no menu do topo: FQ (Física + Química) ou Matemática A.
export type Disciplina = 'fq' | 'matematica';

export const nomeComponente: Record<Componente, string> = {
  fisica: 'Física',
  quimica: 'Química',
  matematica: 'Matemática A',
};
export const disciplinaDoComponente = (c: Componente): Disciplina => (c === 'matematica' ? 'matematica' : 'fq');

// Os dois ficheiros têm a mesma forma: tema → subtema → competências.
const temas = [...dadosFq.temas, ...dadosMatematica.temas];

export interface Competencia {
  id: string;
  nome: string;
  ae: string;
  tipo: TipoCompetencia;
  ano: Ano;
  componente: Componente;
  disciplina: Disciplina;
  tema: string;
  subtema: string;
  subtemaId: string; // por ex. "10-fisica-energia-e-movimentos" (usado nos endereços)
}

// "Energia e movimentos" → "energia-e-movimentos"
function slug(t: string): string {
  return t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const idSubtema = (ano: number, componente: string, subtema: string) => `${ano}-${componente}-${slug(subtema)}`;

// A estrutura de capítulos (tema → subtemas), pela ordem do documento oficial.
export const capitulos = temas.map((tema) => ({
  ano: tema.ano as Ano,
  componente: tema.componente as Componente,
  disciplina: disciplinaDoComponente(tema.componente as Componente),
  tema: tema.tema,
  subtemas: tema.subtemas.map((sub) => ({
    id: idSubtema(tema.ano, tema.componente, sub.subtema),
    nome: sub.subtema,
    competencias: sub.competencias.map((c) => c.id),
  })),
}));

// O JSON está organizado como o documento oficial (tema → subtema → competências).
// Aqui "achatamos" tudo numa lista, guardando o tema e o subtema em cada competência.
export const competencias: Competencia[] = temas.flatMap((tema) =>
  tema.subtemas.flatMap((sub) =>
    sub.competencias.map((c) => ({
      ...c,
      tipo: c.tipo as TipoCompetencia,
      ano: tema.ano as Ano,
      componente: tema.componente as Componente,
      disciplina: disciplinaDoComponente(tema.componente as Componente),
      tema: tema.tema,
      subtema: sub.subtema,
      subtemaId: idSubtema(tema.ano, tema.componente, sub.subtema),
    })),
  ),
);

const porId = new Map(competencias.map((c) => [c.id, c]));

// Proteção: se alguém repetir um id por engano, o site não compila.
if (porId.size !== competencias.length) {
  const vistos = new Set<string>();
  const repetidos = competencias.filter((c) => vistos.has(c.id) || !vistos.add(c.id)).map((c) => c.id);
  throw new Error(`competencias.json tem ids repetidos: ${repetidos.join(', ')}`);
}

export const idsCompetencias = competencias.map((c) => c.id);

export function getCompetencia(id: string): Competencia | undefined {
  return porId.get(id);
}
