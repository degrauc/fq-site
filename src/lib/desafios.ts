// Acesso aos desafios. Os que ainda não foram revistos (revisto: false)
// só aparecem em modo de desenvolvimento (npm run dev), nunca no site publicado.
import { getCollection, type CollectionEntry } from 'astro:content';
import { getCompetencia } from './competencias';

export type Desafio = CollectionEntry<'desafios'>;

export async function getDesafios(): Promise<Desafio[]> {
  const todos = await getCollection('desafios', (d) => d.data.revisto || import.meta.env.DEV);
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
