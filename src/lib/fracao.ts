// Divisões escritas na vertical (numerador por cima, denominador por baixo), nunca com "/".
// Devolvem HTML para usar com set:html (por ex. dentro de uma fórmula).
// Regra de design: docs/decisoes-design.md, "Fórmulas: divisões na vertical".

// Fração: fracao('m', 'M') → m sobre M.
export const fracao = (num: string, den: string) =>
  `<span class="mx-1 inline-flex flex-col items-center align-middle leading-[1.15]">` +
  `<span class="px-1 pb-0.5">${num}</span>` +
  `<span class="border-t-2 border-current px-1 pt-0.5">${den}</span></span>`;

// Mantém um valor numa só linha (por ex. "2,76 × 10⁻³ mol" não se parte a meio).
export const junto = (s: string) => `<span class="whitespace-nowrap">${s}</span>`;
