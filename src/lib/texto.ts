// Formatação simples para os textos curtos dos desafios (enunciados, dicas, mensagens).
// Aceita **negrito** e *itálico*. Tudo o resto é texto normal (HTML não é interpretado).

export function escapar(t: string): string {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function formatar(t: string): string {
  return escapar(t)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, '<i>$1</i>');
}

// Divide um texto em parágrafos (separados por uma linha em branco).
export function paragrafos(t: string): string[] {
  return t
    .trim()
    .split(/\n\s*\n/)
    .map((p) => formatar(p.replace(/\s*\n\s*/g, ' ')));
}

// "16,7" ou "16.7" → 16.7. Devolve null se não for um número.
export function lerNumero(t: string): number | null {
  const limpo = t.trim().replace(/\s/g, '').replace(',', '.');
  if (!/^[-+]?\d*\.?\d+(e[-+]?\d+)?$/i.test(limpo)) return null;
  return Number(limpo);
}
