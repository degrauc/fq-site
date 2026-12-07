// Acesso às páginas de teoria (FQ e Matemática A). As que ainda não foram revistas
// (revisto: false) só aparecem em modo de desenvolvimento, como os desafios.
// A disciplina de uma página é a da sua primeira competência.
import { getCollection, type CollectionEntry } from 'astro:content';
import { competenciasDe, type Desafio } from './desafios';
import { getCompetencia, type Disciplina } from './competencias';

export type Teoria = CollectionEntry<'teoria'>;

// Onde vivem os desafios e a teoria de cada disciplina.
// laboratorio: lista das atividades laboratoriais (só FQ).
export const urlsDisciplina: Record<Disciplina, { desafios: string; teoria: string; laboratorio?: string; nome: string }> = {
  fq: { desafios: '/desafios', teoria: '/desafios/teoria', laboratorio: '/laboratorio', nome: 'Física e Química A' },
  matematica: { desafios: '/matematica', teoria: '/matematica/teoria', nome: 'Matemática A' },
};

// Capítulo (subtema) de uma página de teoria: o da sua primeira competência.
export const capituloDe = (t: Teoria) => getCompetencia(t.data.competencias[0])!;
export const disciplinaDaTeoria = (t: Teoria): Disciplina => capituloDe(t).disciplina;

export async function getTeorias(disciplina?: Disciplina): Promise<Teoria[]> {
  const todas = await getCollection(
    'teoria',
    (t) => (t.data.revisto || import.meta.env.DEV) && (!disciplina || disciplinaDaTeoria(t) === disciplina),
  );
  return todas.sort((a, b) => a.data.ano - b.data.ano || a.data.ordem - b.data.ordem);
}

export const urlTeoria = (t: Teoria) => `${urlsDisciplina[disciplinaDaTeoria(t)].teoria}/${t.id}`;

// Páginas de teoria que explicam alguma competência treinada neste desafio.
export function teoriasDe(d: Desafio, teorias: Teoria[]): Teoria[] {
  const comps = competenciasDe(d);
  return teorias.filter((t) => t.data.competencias.some((c) => comps.includes(c)));
}
