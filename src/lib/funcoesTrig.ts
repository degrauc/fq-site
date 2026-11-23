// Contas e textos da teoria "Funções trigonométricas" (Matemática A, 11.º ano).
// Um só sítio para as expressões, para que os desenhos e os textos digam sempre o mesmo.
import { frac, num, piFrac } from './graficos';

// Fração [numerador, denominador], para escrever c sem decimais (½, 2, −1, ...).
export type Fracao = [number, number];
export const valor = ([n, d]: Fracao) => n / d;

export type Funcao = 'sen' | 'cos';
export const FUNCOES: Record<Funcao, (x: number) => number> = { sen: Math.sin, cos: Math.cos };

// Parâmetros da família y = a + b·f(c(x − d)). d é guardado em quartos de π: dq = 1 → d = π/4.
export interface Familia {
  f: Funcao;
  a: number;
  b: number;
  c: Fracao;
  dq: number;
}

export const funcaoFamilia = (p: Familia) => {
  const f = FUNCOES[p.f];
  const c = valor(p.c);
  const d = (p.dq * Math.PI) / 4;
  return (x: number) => p.a + p.b * f(c * (x - d));
};

// Coeficiente c escrito antes do x: 1 → "", 2 → "2", 1/2 → "½", −1 → "−".
function textoC([n, d]: Fracao): string {
  const sinal = n * d < 0 ? '−' : '';
  const a = Math.abs(n);
  const b = Math.abs(d);
  if (a === 1 && b === 1) return sinal;
  if (a === 1 && b === 2) return `${sinal}½`;
  return `${sinal}${frac(a, b)}`;
}

// Argumento: "x", "2x", "½x", "x − π/4", "2(x + π/2)".
export function textoArgumento(c: Fracao, dq = 0): string {
  const tc = textoC(c);
  if (dq === 0) return `${tc}x`;
  const dentro = `x ${dq > 0 ? '−' : '+'} ${piFrac(Math.abs(dq), 4)}`;
  return tc === '' ? dentro : `${tc}(${dentro})`;
}

// "sen x", "sen(2x)", "cos(x − π/4)".
export function textoFuncao(f: string, c: Fracao, dq = 0): string {
  const arg = textoArgumento(c, dq);
  return arg === 'x' ? `${f} x` : `${f}(${arg})`;
}

// "y = 1 + 2 sen(2x)", "y = −cos(x/2)", "y = −1 − 3 sen x".
export function textoFamilia(p: Familia): string {
  const fn = textoFuncao(p.f, p.c, p.dq);
  const coef = Math.abs(p.b) === 1 ? '' : `${num(Math.abs(p.b))} `;
  if (p.a === 0) return `y = ${p.b < 0 ? '−' : ''}${coef}${fn}`;
  return `y = ${num(p.a)} ${p.b < 0 ? '−' : '+'} ${coef}${fn}`;
}

// Período: seno e cosseno 2π/|c|; tangente π/|c|.
export const textoPeriodo = ([n, d]: Fracao, tangente = false) => piFrac(tangente ? Math.abs(d) : 2 * Math.abs(d), Math.abs(n));

// O que cada parâmetro faz ao gráfico, em palavras (null = não muda nada).
export function efeitoC([n, d]: Fracao): string | null {
  const c = Math.abs(n / d);
  const partes: string[] = [];
  if (c > 1) partes.push(`contração horizontal de coeficiente ${frac(Math.abs(d), Math.abs(n))}`);
  if (c < 1) partes.push(`dilatação horizontal de coeficiente ${frac(Math.abs(d), Math.abs(n))}`);
  if (n * d < 0) partes.push('reflexão no eixo Oy');
  return partes.length ? partes.join(' + ') : null;
}
export function efeitoD(dq: number): string | null {
  if (dq === 0) return null;
  return `translação horizontal: ${piFrac(Math.abs(dq), 4)} para a ${dq > 0 ? 'direita' : 'esquerda'}`;
}
export function efeitoB(b: number): string | null {
  const partes: string[] = [];
  if (Math.abs(b) > 1) partes.push(`dilatação vertical de coeficiente ${num(Math.abs(b))}`);
  if (Math.abs(b) < 1) partes.push(`contração vertical de coeficiente ${num(Math.abs(b))}`);
  if (b < 0) partes.push('reflexão no eixo Ox');
  return partes.length ? partes.join(' + ') : null;
}
export function efeitoA(a: number): string | null {
  if (a === 0) return null;
  return `translação vertical: ${num(Math.abs(a))} para ${a > 0 ? 'cima' : 'baixo'}`;
}

// Duas funções são a mesma se coincidem em muitos pontos (serve para aceitar
// expressões diferentes do mesmo gráfico, por exemplo com cos em vez de sen).
export function iguais(f: (x: number) => number, g: (x: number) => number, de = -2 * Math.PI, ate = 2 * Math.PI) {
  for (let i = 0; i <= 60; i++) {
    const x = de + ((ate - de) * i) / 60 + 0.0123;
    if (Math.abs(f(x) - g(x)) > 1e-6) return false;
  }
  return true;
}

// Eletrocardiograma simplificado (secção "Funções periódicas"): um batimento a cada 0,8 s.
export const PERIODO_ECG = 0.8;
const onda = (t: number, centro: number, largura: number, altura: number) => altura * Math.exp(-(((t - centro) / largura) ** 2));
export function ecg(t: number): number {
  const u = ((t % PERIODO_ECG) + PERIODO_ECG) % PERIODO_ECG;
  return onda(u, 0.12, 0.035, 0.15) + onda(u, 0.27, 0.012, -0.12) + onda(u, 0.3, 0.013, 1) + onda(u, 0.335, 0.014, -0.25) + onda(u, 0.53, 0.05, 0.3);
}

// Maré (secções 9 e 10): altura da água, em metros, t horas depois da meia-noite.
// Máximo 3,2 m às 0 h, 12 h e 24 h; mínimo 0,8 m às 6 h e 18 h; período 12 h.
export const mare = (t: number) => 2 + 1.2 * Math.cos((Math.PI * t) / 6);

// Intervalos de [0, 24] em que a maré está pelo menos à altura "limite".
export function acimaDe(limite: number): [number, number][] {
  const q = (limite - 2) / 1.2;
  if (q <= -1) return [[0, 24]];
  if (q > 1) return [];
  const meio = (6 * Math.acos(q)) / Math.PI; // meia largura de cada intervalo, em horas
  const intervalos: [number, number][] = [];
  for (const centro of [0, 12, 24]) {
    const de = Math.max(0, centro - meio);
    const ate = Math.min(24, centro + meio);
    if (ate > de) intervalos.push([de, ate]);
  }
  return intervalos;
}
