// Liga e desliga a missão de um interativo (ver Missao.astro).
export function missaoFeita(raiz: Element, texto: string, feita = true) {
  const m = raiz.querySelector<HTMLElement>('[data-missao]');
  if (!m) return;
  if (feita) m.dataset.feita = '';
  else delete m.dataset.feita;
  m.querySelector('[data-visto]')!.textContent = feita ? '✓' : '';
  m.querySelector('[data-missao-texto]')!.textContent = texto;
}

// Atalho para os scripts: muda atributos de um elemento SVG, com números arredondados.
export function atributos(el: Element | null, a: Record<string, number | string>) {
  if (!el) return;
  for (const [k, v] of Object.entries(a)) el.setAttribute(k, typeof v === 'number' ? v.toFixed(1) : v);
}
