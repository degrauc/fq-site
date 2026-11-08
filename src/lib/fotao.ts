// Geometria do diagrama de níveis de energia do passo "fotao".
// Usada pelo desenho (FotaoInterativo.astro) e pela animação (jogo.ts),
// para os dois porem as coisas nos mesmos sítios.
import type { PassoFotao } from './verificar';

export const GEO = {
  largura: 560,
  altura: 440,
  topo: 16,
  base: 424,
  xNiveis0: 120, // onde começam as linhas dos níveis
  xNiveis1: 440, // onde acabam
  xEletrao: 210,
  xFotao: 320,
  xEc: 380,
};

// Converte uma energia (na unidade do passo) na altura do desenho.
export function escalaFotao(passo: PassoFotao) {
  const energias = passo.niveis.map((nv) => nv.energia);
  const ei = passo.niveis.find((nv) => nv.n === passo.inicial)!.energia;
  const emin = Math.min(...energias) - 0.2;
  const emax = Math.max(0.6, passo.max + ei) + 0.12; // espaço acima de 0 para o eletrão livre
  const y = (e: number) => GEO.topo + ((emax - e) / (emax - emin)) * (GEO.base - GEO.topo);
  return { y, emin, emax, ei };
}

// 1.938 → "1,938"; até 3 casas decimais.
export const formatarEnergia = (e: number) => String(Math.round(e * 1000) / 1000).replace('.', ',');
