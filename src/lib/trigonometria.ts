// Contas de trigonometria para as páginas de teoria (círculo trigonométrico).
// Os ângulos estão em graus, porque é assim que o aluno os escolhe;
// as funções devolvem texto já escrito em português (vírgula decimal, "sen", "tg").

const RAD = Math.PI / 180;
const PERTO = 1e-9;

export const sen = (graus: number) => limpar(Math.sin(graus * RAD));
export const cos = (graus: number) => limpar(Math.cos(graus * RAD));
// null quando a tangente não está definida (cos = 0: 90°, 270°, ...).
export const tg = (graus: number) => (Math.abs(cos(graus)) < PERTO ? null : limpar(Math.tan(graus * RAD)));

// Evita "-0" e 1,2246e-16 em vez de 0.
function limpar(v: number) {
  return Math.abs(v) < PERTO ? 0 : v;
}

// Ângulo entre 0° e 360° (exclusive) com o mesmo lado extremidade.
export const reduzir = (graus: number) => ((graus % 360) + 360) % 360;

// 150 → "2.º quadrante"; ângulos sobre os eixos → "sobre o eixo Ox" / "Oy".
export function quadrante(graus: number): string {
  const a = reduzir(graus);
  if (a % 180 === 0) return 'sobre o eixo Ox';
  if (a % 90 === 0) return 'sobre o eixo Oy';
  return `${Math.floor(a / 90) + 1}.º quadrante`;
}

// Voltas completas: 390 → { voltas: 1, resto: 30 }; −30 → { voltas: 0, resto: −30 }.
export function voltas(graus: number) {
  const v = Math.trunc(graus / 360);
  return { voltas: Math.abs(v), resto: graus - v * 360, sentido: graus < 0 ? 'negativo' : 'positivo' };
}

const mdc = (a: number, b: number): number => (b === 0 ? Math.abs(a) : mdc(b, a % b));

// Graus → radianos, em múltiplos de π quando o ângulo é "bonito":
// 150 → "5π/6", 180 → "π", −90 → "−π/2", 0 → "0". Os outros ficam em decimal: 50 → "≈ 0,87".
export function radianos(graus: number): string {
  if (graus === 0) return '0';
  if (Number.isInteger(graus)) {
    const d = mdc(graus, 180);
    const num = graus / d;
    const den = 180 / d;
    if (den <= 12) {
      const sinal = num < 0 ? '−' : '';
      const n = Math.abs(num) === 1 ? '' : String(Math.abs(num));
      return `${sinal}${n}π${den === 1 ? '' : `/${den}`}`;
    }
  }
  return `≈ ${decimal(graus * RAD)}`;
}

// 0.866 → "0,87"; −0.5 → "−0,50"
export function decimal(v: number, casas = 2): string {
  const t = Math.abs(v).toFixed(casas).replace('.', ',');
  return v < -PERTO && t !== (0).toFixed(casas).replace('.', ',') ? `−${t}` : t;
}

// Valores exatos que se sabem de cor (ângulos múltiplos de 30° ou de 45°).
const EXATOS: [number, string][] = [
  [0, '0'],
  [0.5, '1/2'],
  [Math.SQRT2 / 2, '√2/2'],
  [Math.sqrt(3) / 2, '√3/2'],
  [1, '1'],
  [Math.sqrt(3) / 3, '√3/3'],
  [Math.sqrt(3), '√3'],
];

// Valor exato, se o ângulo for notável: exato(sen(150), 150) → "1/2". Senão null.
export function exato(v: number, graus: number): string | null {
  if (!Number.isInteger(graus) || (graus % 30 !== 0 && graus % 45 !== 0)) return null;
  const par = EXATOS.find(([x]) => Math.abs(Math.abs(v) - x) < 1e-6);
  if (!par) return null;
  return v < -PERTO ? `−${par[1]}` : par[1];
}

// Texto completo para mostrar: "−√3/2 ≈ −0,87", "1/2 = 0,50" ou "≈ 0,64".
export function mostrar(v: number | null, graus: number): string {
  if (v === null) return 'não está definida';
  const e = exato(v, graus);
  if (e === null) return `≈ ${decimal(v)}`;
  if (/^−?\d+$/.test(e)) return e; // 0, 1, −1: já é exato e decimal
  return `${e} ≈ ${decimal(v)}`;
}

// Sinal de um valor, em palavras (para o resumo do quadrante).
export const sinal = (v: number | null) => (v === null ? '—' : v > 0 ? '+' : v < 0 ? '−' : '0');
