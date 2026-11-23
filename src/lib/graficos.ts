// Desenhar gráficos de funções em SVG (páginas de teoria de Matemática A).
// Uma "janela" liga as coordenadas da matemática (x, y) às coordenadas do desenho:
// x de xmin a xmax ocupa 0..largura; y de ymin a ymax ocupa altura..0 (o SVG cresce para baixo).
// Funciona no servidor (desenhos fixos) e no browser (desenhos que mudam).

export interface Janela {
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  largura: number;
  altura: number;
}

export const gx = (j: Janela, x: number) => ((x - j.xmin) / (j.xmax - j.xmin)) * j.largura;
export const gy = (j: Janela, y: number) => ((j.ymax - y) / (j.ymax - j.ymin)) * j.altura;

// viewBox com margem para os rótulos dos eixos.
export const caixa = (j: Janela) => `-44 -22 ${j.largura + 78} ${j.altura + 52}`;

// Caminho SVG ("d") do gráfico de f. Levanta a caneta onde f não está definida
// e nos saltos de +∞ para −∞ (assíntotas da tangente).
export function curva(j: Janela, f: (x: number) => number, pontos = 600, de = j.xmin, ate = j.xmax): string {
  const alto = j.ymax - j.ymin;
  let d = '';
  let caneta = false;
  let anterior = 0;
  for (let i = 0; i <= pontos; i++) {
    const x = de + ((ate - de) * i) / pontos;
    let y = f(x);
    if (!Number.isFinite(y)) {
      caneta = false;
      continue;
    }
    y = Math.max(j.ymin - alto, Math.min(j.ymax + alto, y));
    if (caneta && Math.abs(y - anterior) > 2 * alto) caneta = false;
    d += `${caneta ? 'L' : 'M'}${gx(j, x).toFixed(1)} ${gy(j, y).toFixed(1)}`;
    caneta = true;
    anterior = y;
  }
  return d;
}

const mdc = (a: number, b: number): number => (b === 0 ? Math.abs(a) : mdc(b, a % b));

// Fração de π: piFrac(3, 2) → "3π/2"; piFrac(−1) → "−π"; piFrac(1, 4) → "π/4"; piFrac(0) → "0".
export function piFrac(num: number, den = 1): string {
  if (num === 0) return '0';
  const d = mdc(num, den);
  const n = num / d;
  const m = den / d;
  const sinal = n * m < 0 ? '−' : '';
  const a = Math.abs(n);
  const b = Math.abs(m);
  return `${sinal}${a === 1 ? '' : a}π${b === 1 ? '' : `/${b}`}`;
}

// Fração simples: frac(1, 2) → "1/2"; frac(4, 2) → "2"; frac(−3) → "−3".
export function frac(num: number, den = 1): string {
  const d = mdc(num, den);
  const n = num / d;
  const m = den / d;
  const sinal = n * m < 0 ? '−' : '';
  return `${sinal}${Math.abs(n)}${Math.abs(m) === 1 ? '' : `/${Math.abs(m)}`}`;
}

// Número em português, sem zeros a mais: 1.5 → "1,5"; 2 → "2"; −0.25 → "−0,25".
export function num(v: number, casas = 2): string {
  const t = Math.abs(v).toFixed(casas).replace(/\.?0+$/, '').replace('.', ',');
  return v < 0 && t !== '0' ? `−${t}` : t;
}

// Horas decimais em horas e minutos: 7.25 → "7 h 15 min"; 10 → "10 h 00 min".
export function horasMinutos(t: number): string {
  const total = Math.round(t * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${h} h ${String(m).padStart(2, '0')} min`;
}

// Marcas no eixo Ox em múltiplos de π/den (sem o 0). "cada" escolhe quais levam rótulo.
export function marcasPi(j: Janela, den: number, cada = 1) {
  const marcas: { v: number; rot: string }[] = [];
  const k0 = Math.ceil((j.xmin * den) / Math.PI - 1e-9);
  const k1 = Math.floor((j.xmax * den) / Math.PI + 1e-9);
  for (let k = k0; k <= k1; k++) {
    if (k === 0) continue;
    marcas.push({ v: (k * Math.PI) / den, rot: k % cada === 0 ? piFrac(k, den) : '' });
  }
  return marcas;
}

// Marcas em números inteiros (ou de "passo" em "passo"), sem o 0.
export function marcasNum(de: number, ate: number, passo = 1, rotular = (v: number) => num(v)) {
  const marcas: { v: number; rot: string }[] = [];
  for (let v = Math.ceil(de / passo) * passo; v <= ate + 1e-9; v += passo) {
    if (Math.abs(v) < 1e-9) continue;
    marcas.push({ v, rot: rotular(v) });
  }
  return marcas;
}
