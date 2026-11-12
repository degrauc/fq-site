// Acesso às páginas das atividades laboratoriais (AL).
// Tal como os desafios, as que ainda não foram revistas (revisto: false)
// só aparecem em modo de desenvolvimento (npm run dev).
import { getCollection, type CollectionEntry } from 'astro:content';
import { competenciasDe, type Desafio } from './desafios';

export type Atividade = CollectionEntry<'laboratorio'>;

export async function getAtividades(): Promise<Atividade[]> {
  const todas = await getCollection('laboratorio', (a) => a.data.revisto || import.meta.env.DEV);
  return todas.sort((a, b) => a.data.ano - b.data.ano || a.data.codigo.localeCompare(b.data.codigo));
}

// AL treinadas num desafio: as que têm a competência de algum dos seus passos.
export function atividadesDe(d: Desafio, atividades: Atividade[]): Atividade[] {
  const comps = competenciasDe(d);
  return atividades.filter((a) => comps.includes(a.data.competencia));
}

// Endereço da página de uma AL.
export const urlAtividade = (a: Atividade) => `/laboratorio/${a.id}`;
