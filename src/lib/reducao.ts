// Redução ao 1.º quadrante (teoria de Matemática A, 11.º ano).
// Duas peças:
//   1. TRANSFORMACOES: os ângulos associados a α (−α, π ± α, π/2 ± α, 3π/2 ± α, α + 2kπ),
//      cada um com a coordenada de P' escrita com sen α / cos α e a figura geométrica.
//   2. reduzirPassos(): os passos para calcular o valor exato de sen/cos/tg de um ângulo
//      notável sem calculadora (tirar voltas → escrever como π ± x ou 2π − x → sinal → valor).
// Ângulos em graus (como no resto do site); os textos para o aluno saem em radianos.
import { radianos, reduzir } from './trigonometria';

export type Funcao = 'sen' | 'cos' | 'tg';
type Base = 'sen' | 'cos';
// Uma coordenada de P' em função de α: por ex. { f: 'sen', s: -1 } = −sen α.
export interface Coord {
  f: Base;
  s: 1 | -1;
}

export interface Transformacao {
  id: string;
  rotulo: string; // como aparece no botão e nas fórmulas: "π/2 + α"
  angulo: (alfa: number) => number; // em graus
  x: Coord; // abcissa de P' = cos(rotulo)
  y: Coord; // ordenada de P' = sen(rotulo)
  figura: string; // o que acontece a P, em poucas palavras
  // Desenho: espelho numa reta (ângulo da reta, em graus) ou rodar (ângulo da rotação).
  espelho?: number;
  rodar?: number;
  base: number; // eixo de onde se mede α para chegar a P' (para desenhar o arco de α)
}

const C = (f: Base, s: 1 | -1 = 1): Coord => ({ f, s });

export const TRANSFORMACOES: Transformacao[] = [
  { id: 'menos', rotulo: '−α', angulo: (a) => -a, x: C('cos'), y: C('sen', -1), figura: 'Espelho no eixo Ox', espelho: 0, base: 0 },
  { id: 'pi-menos', rotulo: 'π − α', angulo: (a) => 180 - a, x: C('cos', -1), y: C('sen'), figura: 'Espelho no eixo Oy', espelho: 90, base: 180 },
  { id: 'pi-mais', rotulo: 'π + α', angulo: (a) => 180 + a, x: C('cos', -1), y: C('sen', -1), figura: 'Meia volta (simetria na origem)', rodar: 180, base: 180 },
  { id: 'meio-menos', rotulo: 'π/2 − α', angulo: (a) => 90 - a, x: C('sen'), y: C('cos'), figura: 'Espelho na bissetriz y = x', espelho: 45, base: 90 },
  { id: 'meio-mais', rotulo: 'π/2 + α', angulo: (a) => 90 + a, x: C('sen', -1), y: C('cos'), figura: 'Rodar um quarto de volta', rodar: 90, base: 90 },
  { id: 'tres-menos', rotulo: '3π/2 − α', angulo: (a) => 270 - a, x: C('sen', -1), y: C('cos', -1), figura: 'Espelho na reta y = −x', espelho: -45, base: 270 },
  { id: 'tres-mais', rotulo: '3π/2 + α', angulo: (a) => 270 + a, x: C('sen'), y: C('cos', -1), figura: 'Rodar três quartos de volta', rodar: 270, base: 270 },
  { id: 'voltas', rotulo: 'α + 2kπ', angulo: (a) => a + 360, x: C('cos'), y: C('sen'), figura: 'Voltas completas: P não sai do sítio', rodar: 360, base: 0 },
];

// sen, cos e tg do ângulo associado, em função de α. Por ex. π/2 + α:
// { sen: {f:'cos', s:1}, cos: {f:'sen', s:-1}, tg: { troca: true, s: -1 } } → tg = −1/tg α.
export function formulas(t: Transformacao) {
  return {
    sen: t.y,
    cos: t.x,
    tg: { troca: t.x.f === 'sen', s: (t.x.s * t.y.s) as 1 | -1 },
  };
}

// Texto de uma coordenada: "−sen α", "cos α".
export const textoCoord = (c: Coord) => `${c.s < 0 ? '−' : ''}${c.f} α`;
export const textoTg = (t: { troca: boolean; s: 1 | -1 }) => `${t.s < 0 ? '−' : ''}${t.troca ? '1/tg α' : 'tg α'}`;

// Para o "Testa-te": a resposta certa e as 4 opções de uma função de um ângulo associado.
export function opcoesPergunta(t: Transformacao, fn: Funcao) {
  const fs = formulas(t);
  if (fn === 'tg') {
    return { certa: textoTg(fs.tg), opcoes: ['tg α', '−tg α', '1/tg α', '−1/tg α'] };
  }
  return { certa: textoCoord(fs[fn]), opcoes: ['sen α', '−sen α', 'cos α', '−cos α'] };
}

// ── Valor exato sem calculadora ────────────────────────────────────────────

// Valores exatos dos ângulos de referência (30°, 45°, 60°).
export const EXATOS: Record<30 | 45 | 60, Record<Funcao, string>> = {
  30: { sen: '1/2', cos: '√3/2', tg: '√3/3' },
  45: { sen: '√2/2', cos: '√2/2', tg: '1' },
  60: { sen: '√3/2', cos: '1/2', tg: '√3' },
};

// Sinal de cada função em cada quadrante (1 a 4).
export function sinalNoQuadrante(fn: Funcao, q: number): 1 | -1 {
  const s = q <= 2 ? 1 : -1; // seno: + em cima
  const c = q === 1 || q === 4 ? 1 : -1; // cosseno: + à direita
  return fn === 'sen' ? s : fn === 'cos' ? c : ((s * c) as 1 | -1);
}

export interface Passos {
  angulo: number; // graus (como foi pedido)
  semVoltas: number; // entre 0° e 360°
  voltas: string | null; // "13π/6 − 2π = π/6", ou null se já está entre 0 e 2π
  quadrante: number;
  ref: 30 | 45 | 60; // ângulo de referência no 1.º quadrante
  forma: string; // "π − π/6" (como se escreve o ângulo a partir do eixo Ox)
  reduzida: string; // "cos(π − π/6) = −cos(π/6)"
  sinal: 1 | -1;
  valor: string; // "−√3/2"
}

// Passos para um ângulo notável fora dos eixos (múltiplo de 30° ou 45°, não de 90°).
export function reduzirPassos(fn: Funcao, angulo: number): Passos {
  const r = reduzir(angulo);
  const q = Math.floor(r / 90) + 1;
  const ref = (q === 1 ? r : q === 2 ? 180 - r : q === 3 ? r - 180 : 360 - r) as 30 | 45 | 60;
  if (!(ref in EXATOS)) throw new Error(`Ângulo sem valor exato conhecido: ${angulo}°`);
  const n = (angulo - r) / 360; // voltas a tirar (negativo: a somar)
  const voltas =
    n === 0 ? null : `${radianos(angulo)} ${n > 0 ? '−' : '+'} ${Math.abs(n) === 1 ? '2π' : `${2 * Math.abs(n)}π`} = ${radianos(r)}`;
  const x = radianos(ref);
  const forma = q === 1 ? x : q === 2 ? `π − ${x}` : q === 3 ? `π + ${x}` : `2π − ${x}`;
  const sinal = sinalNoQuadrante(fn, q);
  const reduzida = q === 1 ? `${fn}(${x})` : `${fn}(${forma}) = ${sinal < 0 ? '−' : ''}${fn}(${x})`;
  return { angulo, semVoltas: r, voltas, quadrante: q, ref, forma, reduzida, sinal, valor: `${sinal < 0 ? '−' : ''}${EXATOS[ref][fn]}` };
}

// Ângulos para praticar (graus): todos fora do 1.º quadrante, alguns com voltas ou negativos.
export const ANGULOS_PRATICA = [120, 135, 150, 210, 225, 240, 300, 315, 330, 390, 495, 600, -60, -135, -150];
