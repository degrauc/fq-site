// Ajudas para os desenhos da teoria "Declive e inclinação": arrastar pontos e desenhar retas.
import { gx, gy, type Janela } from '../../../lib/graficos';
import { RAD } from '../../../lib/retas';

// Extremos de uma reta que passa em (x0, y0) com inclinação "ang" (graus), bem para lá da janela:
// o desenho corta-a com o clipPath do gráfico (Eixos com "recorte").
export function extremos(j: Janela, x0: number, y0: number, ang: number) {
  const L = 100;
  const dx = Math.cos(ang * RAD) * L;
  const dy = Math.sin(ang * RAD) * L;
  return { x1: gx(j, x0 - dx), y1: gy(j, y0 - dy), x2: gx(j, x0 + dx), y2: gy(j, y0 + dy) };
}

// Inclinação (0° a 179°) da reta que vai de (cx, cy) até ao ponto (x, y), em graus inteiros,
// com "íman" nos ângulos de cor (quando o dedo passa a menos de 3°).
const NOTAVEIS = [0, 30, 45, 60, 90, 120, 135, 150, 180];
export function anguloDe(x: number, y: number, cx = 0, cy = 0) {
  let g = Math.atan2(y - cy, x - cx) / RAD;
  if (g < 0) g += 180;
  const perto = NOTAVEIS.find((n) => Math.abs(g - n) <= 3);
  if (perto !== undefined) g = perto;
  g = Math.round(g);
  return g >= 180 ? 0 : g;
}

// Arrastar no desenho: "comecar" recebe as coordenadas (da matemática) do toque e diz se é para
// arrastar; "mover" é chamado a cada movimento. O SVG deve ter a classe touch-none.
export function arrastar(
  svg: SVGSVGElement,
  j: Janela,
  comecar: (x: number, y: number) => boolean,
  mover: (x: number, y: number) => void,
) {
  let ativo = false;
  const ponto = (ev: PointerEvent): [number, number] | null => {
    const m = svg.getScreenCTM();
    if (!m) return null;
    const k = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    return [j.xmin + (k.x / j.largura) * (j.xmax - j.xmin), j.ymax - (k.y / j.altura) * (j.ymax - j.ymin)];
  };
  svg.addEventListener('pointerdown', (ev) => {
    const p = ponto(ev);
    if (!p || !comecar(p[0], p[1])) return;
    ativo = true;
    svg.setPointerCapture(ev.pointerId);
    mover(p[0], p[1]);
  });
  svg.addEventListener('pointermove', (ev) => {
    if (!ativo) return;
    const p = ponto(ev);
    if (p) mover(p[0], p[1]);
  });
  svg.addEventListener('pointerup', () => (ativo = false));
  svg.addEventListener('pointercancel', () => (ativo = false));
}

// Seta de (x1, y1) a (x2, y2), em coordenadas do desenho: devolve o "d" da ponta.
export function ponta(x1: number, y1: number, x2: number, y2: number, t = 12) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (da: number) => `${(x2 - t * Math.cos(a + da)).toFixed(1)} ${(y2 - t * Math.sin(a + da)).toFixed(1)}`;
  return `M${x2.toFixed(1)} ${y2.toFixed(1)} L${p(0.45)} L${p(-0.45)} Z`;
}
