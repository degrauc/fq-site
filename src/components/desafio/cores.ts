// Cores que os desafios podem pedir para gráficos e barras ("cor: fisica", etc.).
// As classes estão escritas por extenso para o Tailwind as encontrar.
export type Cor = 'fisica' | 'quimica' | 'certo' | 'estrela' | 'tinta';

export const traco: Record<Cor, string> = {
  fisica: 'stroke-fisica',
  quimica: 'stroke-quimica-tinta',
  certo: 'stroke-certo',
  estrela: 'stroke-estrela',
  tinta: 'stroke-tinta',
};

export const preenchimento: Record<Cor, string> = {
  fisica: 'fill-fisica',
  quimica: 'fill-quimica',
  certo: 'fill-certo',
  estrela: 'fill-estrela',
  tinta: 'fill-tinta',
};

// 2.5 → "2,5"
// Número em português: vírgula decimal e sinal de menos verdadeiro (−, não o hífen).
export const num = (n: number) => String(n).replace('.', ',').replace('-', '−');

// Seta de (x1,y1) para (x2,y2): devolve o caminho da linha e o da ponta.
export function seta(x1: number, y1: number, x2: number, y2: number, ponta = 9) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a = (d: number) => [x2 - ponta * Math.cos(ang + d), y2 - ponta * Math.sin(ang + d)];
  const [ax, ay] = a(0.45);
  const [bx, by] = a(-0.45);
  const fimX = x2 - ponta * 0.7 * Math.cos(ang);
  const fimY = y2 - ponta * 0.7 * Math.sin(ang);
  return {
    linha: `M ${x1} ${y1} L ${fimX.toFixed(1)} ${fimY.toFixed(1)}`,
    ponta: `M ${x2} ${y2} L ${ax.toFixed(1)} ${ay.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)} Z`,
  };
}
