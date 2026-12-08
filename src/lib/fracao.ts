// Divisões escritas na vertical (numerador por cima, denominador por baixo), nunca com "/".
// Devolvem HTML para usar com set:html (por ex. dentro de uma fórmula).
// Regra de design: docs/decisoes-design.md, "Fórmulas: divisões na vertical".

// Fração: fracao('m', 'M') → m sobre M. O traço fica a meio da caixa (num e den com o mesmo espaço)
// e tem a largura da parte maior (items-stretch: num e den ocupam a largura toda, centrados).
export const fracao = (num: string, den: string) =>
  `<span class="inline-flex flex-col items-stretch text-center align-middle leading-[1.15]">` +
  `<span class="px-1 pb-0.5">${num}</span>` +
  `<span class="border-t-2 border-current px-1 pt-0.5">${den}</span></span>`;

// Uma fórmula numa linha: cada parte centrada na vertical, para o "=" ficar à altura do traço
// das frações. Partes: texto ou frações, por ex. linha('m =', fracao('4,98 g', '100')).
export const linha = (...partes: string[]) =>
  `<span class="inline-flex flex-wrap items-center gap-x-2 gap-y-1">${partes.map((p) => `<span>${p}</span>`).join('')}</span>`;

// Mantém um valor numa só linha (por ex. "2,76 × 10⁻³ mol" não se parte a meio).
export const junto = (s: string) => `<span class="whitespace-nowrap">${s}</span>`;
