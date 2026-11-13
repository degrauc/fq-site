// Acesso aos desafios. Os que ainda não foram revistos (revisto: false)
// só aparecem em modo de desenvolvimento (npm run dev), nunca no site publicado.
import { getCollection, type CollectionEntry } from 'astro:content';
import { getCompetencia, type Disciplina } from './competencias';

export type Desafio = CollectionEntry<'desafios'>;

// Sem disciplina: todos os desafios (perfil, pastas). Com disciplina: só os de FQ ou de Matemática A.
export async function getDesafios(disciplina?: Disciplina): Promise<Desafio[]> {
  const todos = await getCollection(
    'desafios',
    (d) => (d.data.revisto || import.meta.env.DEV) && (!disciplina || disciplinaDe(d) === disciplina),
  );
  return todos.sort((a, b) => a.data.ano - b.data.ano || a.data.dificuldade - b.data.dificuldade);
}

// Competências testadas num desafio (pela ordem dos passos, sem repetições).
export function competenciasDe(d: Desafio): string[] {
  return [...new Set(d.data.passos.map((p) => p.competencia))];
}

// Onde o desafio se arruma no painel: componentes e subtemas das suas competências.
export function arrumacaoDe(d: Desafio) {
  const comps = competenciasDe(d).map(getCompetencia).filter((c) => c !== undefined);
  return {
    componentes: [...new Set(comps.map((c) => c.componente))],
    subtemas: [...new Set(comps.map((c) => c.subtemaId))],
  };
}

// A disciplina de um desafio vem da competência do primeiro passo
// (um desafio nunca mistura FQ com Matemática A).
export function disciplinaDe(d: Desafio): Disciplina {
  return getCompetencia(d.data.passos[0].competencia)?.disciplina ?? 'fq';
}
