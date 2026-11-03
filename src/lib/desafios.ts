// Acesso aos desafios. Os que ainda não foram revistos (revisto: false)
// só aparecem em modo de desenvolvimento (npm run dev), nunca no site publicado.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Desafio = CollectionEntry<'desafios'>;

export async function getDesafios(): Promise<Desafio[]> {
  const todos = await getCollection('desafios', (d) => d.data.revisto || import.meta.env.DEV);
  return todos.sort((a, b) => a.data.ano - b.data.ano || a.data.dificuldade - b.data.dificuldade);
}

// Competências testadas num desafio (pela ordem dos passos, sem repetições).
export function competenciasDe(d: Desafio): string[] {
  return [...new Set(d.data.passos.map((p) => p.competencia))];
}
