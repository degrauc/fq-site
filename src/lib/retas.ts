// Contas e textos da teoria "Declive e inclinação de uma reta" (Matemática A, 11.º ano).
// Usa frações exatas [numerador, denominador] para que as equações apareçam como no caderno
// ("y = ⅔x + ⅓"), nunca com dízimas.
import { frac, num } from './graficos';

export type Q = [number, number];

const mdc = (a: number, b: number): number => (b === 0 ? Math.abs(a) : mdc(b, a % b));

// Fração simplificada, com o denominador positivo.
export function q(n: number, d = 1): Q {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = mdc(n, d) || 1;
  return [n / g, d / g];
}
export const somaQ = (a: Q, b: Q) => q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
export const multQ = (a: Q, b: Q) => q(a[0] * b[0], a[1] * b[1]);
export const valorQ = (a: Q) => a[0] / a[1];
export const textoQ = (a: Q) => frac(a[0], a[1]);

const VULGAR: Record<string, string> = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾' };

// Coeficiente escrito antes de x (ou de um parêntesis): 1 → "", −1 → "−", 2 → "2", 1/2 → "½", 3/5 → "(3/5)".
export function coef(m: Q): string {
  const sinal = m[0] < 0 ? '−' : '';
  const a: Q = [Math.abs(m[0]), m[1]];
  if (a[0] === 1 && a[1] === 1) return sinal;
  if (a[1] === 1) return `${sinal}${a[0]}`;
  const t = `${a[0]}/${a[1]}`;
  return VULGAR[t] ? `${sinal}${VULGAR[t]}` : `${sinal}(${t})`;
}

// Termo independente com o sinal à frente: 3 → " + 3", −1/2 → " − ½", 0 → "".
function termo(b: Q): string {
  if (b[0] === 0) return '';
  const a: Q = [Math.abs(b[0]), b[1]];
  const t = `${a[0]}/${a[1]}`;
  return ` ${b[0] < 0 ? '−' : '+'} ${a[1] === 1 ? a[0] : (VULGAR[t] ?? t)}`;
}

// "y = 2x + 1", "y = −½x + 4", "y = 3", "y = x".
export function textoReduzida(m: Q, b: Q): string {
  if (m[0] === 0) return `y = ${textoQ(b)}`;
  return `y = ${coef(m)}x${termo(b)}`;
}

// "x − 2", "x + 3", "x" (para y − y₀ = m(x − x₀)).
export const menos = (v: string, n: number) => (n === 0 ? v : `${v} ${n > 0 ? '−' : '+'} ${Math.abs(n)}`);

// Coordenadas: (−2, 1).
export const par = (x: number, y: number) => `(${num(x)}, ${num(y)})`;

// Reta por dois pontos de coordenadas inteiras.
export type Reta = { vertical: true; x: number } | { vertical: false; m: Q; b: Q };
export function retaPorPontos([x1, y1]: [number, number], [x2, y2]: [number, number]): Reta {
  if (x1 === x2) return { vertical: true, x: x1 };
  const m = q(y2 - y1, x2 - x1);
  return { vertical: false, m, b: somaQ(q(y1), multQ(m, q(-x1))) };
}

// Ângulos em graus.
export const RAD = Math.PI / 180;
export const graus = (v: number) => `${num(v, 2)}°`;
// Inclinação a partir do declive: tan⁻¹ dá um ângulo em ]−90°, 90°[; se for negativo, soma-se 180°.
export const calculadora = (m: number) => Math.atan(m) / RAD;
export const inclinacao = (m: number) => {
  const t = calculadora(m);
  return t < 0 ? t + 180 : t;
};
// Ângulo de duas retas (entre 0° e 90°), a partir das inclinações.
export function anguloRetas(a1: number, a2: number) {
  const d = Math.abs(a1 - a2);
  return d > 90 ? 180 - d : d;
}

// Arco de ângulo em coordenadas do desenho (y para baixo), de "de" a "ate" graus, no sentido positivo.
export function arco(cx: number, cy: number, r: number, de: number, ate: number, fechado = false): string {
  const p = (g: number) => `${(cx + r * Math.cos(g * RAD)).toFixed(1)} ${(cy - r * Math.sin(g * RAD)).toFixed(1)}`;
  if (Math.abs(ate - de) < 1e-9) return '';
  const grande = Math.abs(ate - de) > 180 ? 1 : 0;
  const varre = ate > de ? 0 : 1;
  const a = `M${p(de)} A${r} ${r} 0 ${grande} ${varre} ${p(ate)}`;
  return fechado ? `M${cx.toFixed(1)} ${cy.toFixed(1)} L${p(de)} A${r} ${r} 0 ${grande} ${varre} ${p(ate)} Z` : a;
}
