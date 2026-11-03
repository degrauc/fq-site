// Lê o mapa de competências (src/data/competencias.json) e torna-o fácil de usar
// no resto do site: uma lista simples e uma pesquisa por id.
import dados from '../data/competencias.json';

export type TipoCompetencia = 'conceito' | 'calculo' | 'laboratorial';
export type Componente = 'fisica' | 'quimica';

export interface Competencia {
  id: string;
  nome: string;
  ae: string;
  tipo: TipoCompetencia;
  ano: 10 | 11;
  componente: Componente;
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
export const capitulos = dados.temas.map((tema) => ({
  ano: tema.ano as 10 | 11,
  componente: tema.componente as Componente,
  tema: tema.tema,
  subtemas: tema.subtemas.map((sub) => ({
    id: idSubtema(tema.ano, tema.componente, sub.subtema),
    nome: sub.subtema,
    competencias: sub.competencias.map((c) => c.id),
  })),
}));

// O JSON está organizado como o documento oficial (tema → subtema → competências).
// Aqui "achatamos" tudo numa lista, guardando o tema e o subtema em cada competência.
export const competencias: Competencia[] = dados.temas.flatMap((tema) =>
  tema.subtemas.flatMap((sub) =>
    sub.competencias.map((c) => ({
      ...c,
      tipo: c.tipo as TipoCompetencia,
      ano: tema.ano as 10 | 11,
      componente: tema.componente as Componente,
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
