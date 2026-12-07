// O capítulo (subtema do mapa de competências) é a unidade da página de uma disciplina:
// cada capítulo junta a sua teoria, as suas atividades laboratoriais e os seus exercícios,
// numa página só (/desafios/capitulo/<id> em FQ, /matematica/capitulo/<id> em Matemática A).
// Tudo se liga pelas competências: um desafio, uma página de teoria ou uma AL pertencem
// a um capítulo se treinam alguma competência dele.
import { getDesafios, arrumacaoDe, type Desafio } from './desafios';
import { getTeorias, type Teoria } from './teoria';
import { getAtividades, type Atividade } from './laboratorio';
import { capitulos as temas, getCompetencia, type Ano, type Componente, type Disciplina } from './competencias';

export interface Capitulo {
  id: string; // subtemaId, por ex. "10-quimica-ligacao-quimica"
  nome: string;
  tema: string;
  ano: Ano;
  componente: Componente;
  disciplina: Disciplina;
  desafios: Desafio[];
  teorias: Teoria[];
  atividades: Atividade[];
}

export const urlCapitulo = (c: { id: string; disciplina: Disciplina }) =>
  `${c.disciplina === 'matematica' ? '/matematica' : '/desafios'}/capitulo/${c.id}`;

// Endereço da lista de uma disciplina, já com o ano e a matéria escolhidos.
export const urlListaCapitulos = (c: { ano: number; componente: Componente; disciplina: Disciplina }) =>
  c.disciplina === 'matematica' ? `/matematica?ano=${c.ano}` : `/desafios?ano=${c.ano}&componente=${c.componente}`;

// Todos os capítulos de uma disciplina (ou de todas), pela ordem do programa,
// com o seu conteúdo. Os que não têm nada ficam com as listas vazias ("em breve").
export async function getCapitulos(disciplina?: Disciplina): Promise<Capitulo[]> {
  const [desafios, teorias, atividades] = await Promise.all([getDesafios(disciplina), getTeorias(disciplina), getAtividades()]);
  const subtemasDe = (comps: string[]) => new Set(comps.map((c) => getCompetencia(c)?.subtemaId));
  const arrumacao = desafios.map(arrumacaoDe);
  return temas
    .filter((t) => !disciplina || t.disciplina === disciplina)
    .flatMap((t) =>
      t.subtemas.map((s) => ({
        id: s.id,
        nome: s.nome,
        tema: t.tema,
        ano: t.ano,
        componente: t.componente,
        disciplina: t.disciplina,
        desafios: desafios.filter((_, i) => arrumacao[i].subtemas.includes(s.id)),
        teorias: teorias.filter((x) => subtemasDe(x.data.competencias).has(s.id)),
        atividades: atividades.filter((a) => getCompetencia(a.data.competencia)?.subtemaId === s.id),
      })),
    );
}

export const temConteudo = (c: Capitulo) => c.desafios.length + c.teorias.length + c.atividades.length > 0;

// O capítulo principal de um desafio (o do seu primeiro passo), para o "‹ voltar".
export function capituloDoDesafio(d: Desafio) {
  return getCompetencia(d.data.passos[0].competencia);
}
