// Escolhe os próximos desafios para um aluno, com regras simples e explicáveis:
// 1. competências "a treinar" primeiro, depois "a caminho", depois as novas;
// 2. bónus para desafios que trabalham um erro que o aluno comete muitas vezes;
// 3. desafios já feitos contam menos; com 3 estrelas quase nunca voltam;
// 4. sem dados nenhuns, começa pelos mais fáceis.
// Cada recomendação traz o motivo, para o aluno perceber porque a recebeu.
import type { Mestria } from './mestria';
import type { Conclusao } from './progresso';

export interface DesafioInfo {
  id: string;
  titulo: string;
  resumo: string;
  dificuldade: number;
  minutos: number;
  competencias: string[];
  conceitos: string[]; // conceitos errados que os passos sabem diagnosticar
}

export interface Recomendacao {
  desafio: DesafioInfo;
  motivo: string;
}

const PESO = { 'a-treinar': 3, 'a-caminho': 2, nova: 1, dominada: 0.3 } as const;

export function recomendar(
  desafios: DesafioInfo[],
  mestria: Map<string, Mestria>,
  erros: { conceito: string; vezes: number }[],
  concluidos: Record<string, Conclusao>,
  nomeCompetencia: (id: string) => string,
  nomeConceito: (id: string) => string,
  quantos = 3,
): Recomendacao[] {
  const semDados = mestria.size === 0;
  const errosRepetidos = erros.filter((e) => e.vezes >= 2).map((e) => e.conceito);

  const avaliados = desafios.map((d) => {
    if (semDados) return { desafio: d, pontos: 4 - d.dificuldade, motivo: 'Bom para começar' };

    // A competência deste desafio onde o aluno mais precisa de treino.
    let pontos = 0;
    let motivo = '';
    for (const c of d.competencias) {
      const m = mestria.get(c);
      const estado = m ? m.nivel : 'nova';
      if (PESO[estado] > pontos) {
        pontos = PESO[estado];
        motivo =
          estado === 'a-treinar' ? `Para treinar: ${nomeCompetencia(c)} · ${m!.valor}%`
          : estado === 'a-caminho' ? `Para consolidar: ${nomeCompetencia(c)} · ${m!.valor}%`
          : estado === 'nova' ? `Novo para ti: ${nomeCompetencia(c)}`
          : `Para rever: ${nomeCompetencia(c)}`;
      }
    }

    const erro = d.conceitos.find((c) => errosRepetidos.includes(c));
    if (erro) {
      pontos += 2.5;
      motivo = `Trabalha um erro frequente: ${nomeConceito(erro)}`;
    }

    // Já feito: conta menos (o aluno pode lembrar-se das respostas).
    // O motivo continua a ser o diagnóstico; as estrelas só servem de motivo se não houver outro.
    const feito = concluidos[d.id];
    if (feito) {
      pontos *= feito.estrelas === 3 ? 0.1 : 0.5;
      if (feito.estrelas < 3 && motivo.startsWith('Para rever')) motivo = `Repete para chegar às 3 estrelas (tens ${feito.estrelas})`;
    }
    return { desafio: d, pontos, motivo };
  });

  return avaliados
    .sort((a, b) => b.pontos - a.pontos || a.desafio.dificuldade - b.desafio.dificuldade)
    .slice(0, quantos)
    .map(({ desafio, motivo }) => ({ desafio, motivo }));
}
