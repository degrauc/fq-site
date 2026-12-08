// Contas do "Exemplo resolvido" da AL 1.1 (volume e número de moléculas de uma gota de água).
// O aluno pode escrever os valores que mediu, ou pedir valores aleatórios (plausíveis).
// Usado no servidor (valores do exemplo) e no browser (quando o aluno muda um valor), para dar sempre o mesmo texto.
// As contas fazem-se como um aluno as faria à mão: a média arredondada às casas da medição é usada nos passos seguintes.
import { fracao, junto, linha } from './fracao';

export const M_AGUA = 18.02; // g mol⁻¹
export const N_A = 6.02e23; // mol⁻¹

export type Ensaio = { vi: string; vf: string; m: string };

// Exemplo inventado (plausível), não são medições reais.
export const GOTAS_EXEMPLO = '100';
export const ENSAIOS_EXEMPLO: Ensaio[] = [
  { vi: '0,30', vf: '5,30', m: '4,98' },
  { vi: '5,30', vf: '10,40', m: '5,04' },
  { vi: '10,40', vf: '15,30', m: '4,92' },
];

// ---------- números escritos à portuguesa ----------

// "4,98" → 4.98; aceita vírgula ou ponto; vazio ou inválido → null. Só valores ≥ 0.
export const lerNumero = (s: string): number | null => {
  const t = s.trim().replace(',', '.');
  return /^\d+(\.\d+)?$/.test(t) ? Number(t) : null;
};

// Casas decimais escritas: "10,40" → 2.
const casasDe = (s: string) => (s.trim().replace(',', '.').split('.')[1] ?? '').length;

// Inteiro em unidades de 10^-casas → texto: (498, 2) → "4,98".
const comCasas = (inteiro: number, casas: number) => (inteiro / 10 ** casas).toFixed(casas).replace('.', ',');

// Algarismos significativos de um valor escrito: "4,98" → 3, "0,49" → 2, "5,00" → 3.
const contarSig = (s: string) => Math.max(1, s.replace(/[^\d]/g, '').replace(/^0+/, '').length);

const SUP: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = (n: number) => String(n).split('').map((c) => SUP[c]).join('');

// Notação científica com sf algarismos significativos: (0.0027636, 3) → { texto: "2,76 × 10⁻³", valor: 0.00276 }.
const cientifica = (x: number, sf: number) => {
  let e = Math.floor(Math.log10(Math.abs(x)));
  let mant = (x / 10 ** e).toFixed(sf - 1);
  if (Math.abs(Number(mant)) >= 10) { e += 1; mant = (x / 10 ** e).toFixed(sf - 1); }
  return { texto: `${mant.replace('.', ',')} × 10${sup(e)}`, valor: Number(mant) * 10 ** e };
};

// Valor com sf algarismos significativos, sem notação científica quando dá: (0.0498, 3) → "0,0498".
const significativos = (x: number, sf: number) => {
  const t = x.toPrecision(sf);
  return t.includes('e') ? cientifica(x, sf).texto : t.replace('.', ',');
};

// ---------- as contas ----------

// Cada "slot" é um pedaço de HTML que a página mostra (data-slot="<nome>").
export type Resultado =
  | { ok: true; slots: Record<string, string>; maiores: boolean[] }
  | { ok: false; erro: string; invalidos: string[] }; // invalidos: "gotas", "vi-0", "m-2", ...

export function calcular(gotasTexto: string, ensaios: Ensaio[]): Resultado {
  const gotas = Number(gotasTexto.trim());
  if (!/^\d+$/.test(gotasTexto.trim()) || gotas < 1) return { ok: false, erro: 'Escreve o número de gotas.', invalidos: ['gotas'] };

  const vazios: string[] = [];
  ensaios.forEach((e, k) => (['vi', 'vf', 'm'] as const).forEach((c) => { if (lerNumero(e[c]) === null) vazios.push(`${c}-${k}`); }));
  if (vazios.length) return { ok: false, erro: 'Preenche todos os valores do quadro.', invalidos: vazios };

  // Volumes e massas em números inteiros (unidades da última casa escrita), para as contas não terem erros de arredondamento.
  const casasV = Math.max(...ensaios.flatMap((e) => [casasDe(e.vi), casasDe(e.vf)]));
  const casasM = Math.max(...ensaios.map((e) => casasDe(e.m)));
  const int = (s: string, casas: number) => Math.round(lerNumero(s)! * 10 ** casas);

  const v = ensaios.map((e) => int(e.vf, casasV) - int(e.vi, casasV));
  const mau = v.findIndex((x) => x <= 0);
  if (mau >= 0) return { ok: false, erro: `No ensaio ${mau + 1}, V<sub>f</sub> tem de ser maior do que V<sub>i</sub>.`, invalidos: [`vi-${mau}`, `vf-${mau}`] };

  const m = ensaios.map((e) => int(e.m, casasM));
  const vMed = Math.round(v.reduce((a, b) => a + b, 0) / v.length);
  const mMed = Math.round(m.reduce((a, b) => a + b, 0) / m.length);
  if (mMed === 0) return { ok: false, erro: 'A massa da água não pode ser 0.', invalidos: ensaios.map((_, k) => `m-${k}`) };

  const desvios = m.map((x) => Math.abs(x - mMed));
  const dMax = Math.max(...desvios);
  const kMax = desvios.indexOf(dMax);
  const vMedT = comCasas(vMed, casasV);
  const mMedT = comCasas(mMed, casasM);
  const dMaxT = comCasas(dMax, casasM);

  // Por gota: dividir por um número contado não muda os algarismos significativos.
  const sfV = contarSig(vMedT);
  const sfM = contarSig(mMedT);
  const vGota = significativos(vMed / 10 ** casasV / gotas, sfV);
  const mGota = significativos(mMed / 10 ** casasM / gotas, sfM);
  // N_A tem 3 algarismos significativos: o resultado não pode ter mais.
  const sf = Math.min(sfM, 3);
  const n = cientifica((lerNumero(mGota) ?? mMed / 10 ** casasM / gotas) / M_AGUA, sf);
  const N = cientifica(n.valor * N_A, sf);
  const nT = n.texto;
  const NT = N.texto;
  const nomeSf = sf === 1 ? '1 algarismo significativo' : `${sf} algarismos significativos`;
  const como = sfM <= 3 ? 'como a massa medida' : 'como N<sub>A</sub>, que tem 3';

  const slots: Record<string, string> = {
    'v-med': vMedT,
    'm-med': mMedT,
    media: `m̄ = ${mMedT} g`,
    incerteza: `|${comCasas(m[kMax], casasM)} − ${mMedT}| = ${dMaxT} g`,
    relativa: linha(fracao(dMaxT, mMedT), `× 100 = ${significativos((dMax / mMed) * 100, 2)} %`),
    resultado: `m (${gotas} gotas) = (${mMedT} ± ${dMaxT}) g`,
    'conta-v': linha('V =', fracao(`${vMedT} mL`, String(gotas)), junto(`= ${vGota} mL`)),
    'conta-m': linha('m =', fracao(`${mMedT} g`, String(gotas)), junto(`= ${mGota} g`)),
    'conta-n': linha('n =', fracao(`${mGota} g`, '18,02 g mol⁻¹'), junto(`= ${nT} mol`)),
    'conta-nn': linha(`N = ${nT} × 6,02 × 10²³`, junto(`= ${NT}`)),
    frase: `Uma gota tem cerca de <b class="text-tinta">${NT} moléculas</b> de água. O resultado fica com <b class="text-tinta">${nomeSf}</b>, ${como} (dividir por ${gotas} gotas, um número contado, não os altera).`,
  };
  ensaios.forEach((_, k) => {
    slots[`v-${k}`] = comCasas(v[k], casasV);
    slots[`d-${k}`] = comCasas(desvios[k], casasM);
  });
  return { ok: true, slots, maiores: desvios.map((d) => dMax > 0 && d === dMax) };
}

// ---------- valores aleatórios (plausíveis) ----------

// Leituras na bureta de 0,05 em 0,05 mL (metade da menor divisão); balança com 0,01 g.
const leituraBureta = (x: number) => (Math.round(x * 20) / 20).toFixed(2).replace('.', ',');

export function aleatorios(gotasTexto: string): Ensaio[] {
  const gotas = Math.max(1, Number(gotasTexto) || 100);
  const vGota = 0.045 + Math.random() * 0.012; // mL, uma gota típica de bureta
  let vi = Math.round(Math.random() * 20) / 20; // começa entre 0,00 e 1,00 mL
  return [0, 1, 2].map(() => {
    const vol = vGota * gotas * (1 + (Math.random() - 0.5) * 0.05); // as gotas variam um pouco de ensaio para ensaio
    if (vi + vol > 50) vi = Math.round(Math.random() * 20) / 20; // bureta de 50 mL: volta a encher
    const viT = leituraBureta(vi);
    const vfT = leituraBureta(vi + vol);
    const lido = lerNumero(vfT)! - lerNumero(viT)!;
    const massa = lido * 0.997 * (1 + (Math.random() - 0.5) * 0.02); // ρ(água) ≈ 0,997 g/mL, com um pequeno erro
    vi = lerNumero(vfT)!;
    return { vi: viT, vf: vfT, m: massa.toFixed(2).replace('.', ',') };
  });
}
