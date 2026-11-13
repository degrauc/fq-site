// Acesso às páginas de teoria. As que ainda não foram revistas (revisto: false)
// só aparecem em modo de desenvolvimento, como os desafios.
import { getCollection, type CollectionEntry } from 'astro:content';
import { competenciasDe, type Desafio } from './desafios';
import { getCompetencia } from './competencias';

export type Teoria = CollectionEntry<'teoria'>;

export async function getTeorias(): Promise<Teoria[]> {
  const todas = await getCollection('teoria', (t) => t.data.revisto || import.meta.env.DEV);
  return todas.sort((a, b) => a.data.ano - b.data.ano || a.data.ordem - b.data.ordem);
}

export const urlTeoria = (t: Teoria) => `/matematica/teoria/${t.id}`;

// Capítulo (subtema) de uma página de teoria: o da sua primeira competência.
export const capituloDe = (t: Teoria) => getCompetencia(t.data.competencias[0])!;

// Páginas de teoria que explicam alguma competência treinada neste desafio.
export function teoriasDe(d: Desafio, teorias: Teoria[]): Teoria[] {
  const comps = competenciasDe(d);
  return teorias.filter((t) => t.data.competencias.some((c) => comps.includes(c)));
}
