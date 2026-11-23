// Pinta sen / cos / tg com as cores de sempre (sen azul, cos verde, tg amarelo-torrado).
// Recebe texto nosso (nunca do aluno) e devolve HTML para set:html / innerHTML.
const TINTA: Record<string, string> = { sen: 'text-fisica-tinta', cos: 'text-quimica-tinta', tg: 'text-matematica-tinta' };

export const pintar = (texto: string) => texto.replace(/\b(sen|cos|tg)\b/g, (f) => `<span class="${TINTA[f]}">${f}</span>`);
