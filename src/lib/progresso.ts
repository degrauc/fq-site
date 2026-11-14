// Guarda o progresso do aluno no próprio browser (localStorage).
// Sem conta, nada sai do computador do aluno. Com conta, src/lib/sincronizar.ts
// copia-o para a base de dados, tal e qual: cada Tentativa é uma linha da tabela
// "tentativas" e cada Conclusao uma linha de "desafios_concluidos".

const CHAVE = 'fqemjogo:progresso';

export interface Tentativa {
  desafio: string; // id do desafio (nome do ficheiro)
  passo: number; // 0, 1, 2…
  competencia: string; // id em competencias.json
  correto: boolean;
  dicas: number; // dicas já vistas neste passo quando respondeu
  conceitos_errados: string[];
  resolucao_vista?: boolean; // o aluno desistiu e viu a resolução deste passo
  quando: string; // data e hora (ISO)
}

export interface Conclusao {
  estrelas: number;
  quando: string;
}

export interface Progresso {
  versao: 1;
  tentativas: Tentativa[];
  concluidos: Record<string, Conclusao>; // melhor resultado por desafio
}

const vazio = (): Progresso => ({ versao: 1, tentativas: [], concluidos: {} });

// O localStorage pode não existir ou estar bloqueado (modo privado, etc.).
// Nesse caso o jogo funciona na mesma; só não guarda.
export function lerProgresso(): Progresso {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return vazio();
    const p = JSON.parse(bruto);
    return p?.versao === 1 ? p : vazio();
  } catch {
    return vazio();
  }
}

function guardar(p: Progresso) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    /* sem armazenamento disponível */
  }
}

// Cada alteração é anunciada ao resto da página (evento "degrau:progresso"), para
// quem tiver conta a poder copiar para o servidor (src/lib/sincronizar.ts).
// Sem conta, ninguém ouve o anúncio e nada sai do browser.
export type MudancaProgresso =
  | { tipo: 'tentativa'; tentativa: Tentativa }
  | { tipo: 'conclusao'; desafio: string; conclusao: Conclusao }
  | { tipo: 'apagado' };

export const EVENTO_PROGRESSO = 'degrau:progresso';

function anunciar(m: MudancaProgresso) {
  try {
    window.dispatchEvent(new CustomEvent<MudancaProgresso>(EVENTO_PROGRESSO, { detail: m }));
  } catch {
    /* fora do browser */
  }
}

export function registarTentativa(t: Omit<Tentativa, 'quando'>) {
  const p = lerProgresso();
  const tentativa = { ...t, quando: new Date().toISOString() };
  p.tentativas.push(tentativa);
  guardar(p);
  anunciar({ tipo: 'tentativa', tentativa });
}

// "Apagar o meu progresso", pedido pelo aluno (com conta, apaga também no servidor).
export function apagarProgresso() {
  esquecerProgressoLocal();
  anunciar({ tipo: 'apagado' });
}

// Esquece o progresso só neste browser (por exemplo, ao terminar a sessão num
// computador partilhado). O que está na conta fica intacto.
export function esquecerProgressoLocal() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    /* sem armazenamento disponível */
  }
}

export function registarConclusao(desafio: string, estrelas: number) {
  const p = lerProgresso();
  const anterior = p.concluidos[desafio];
  if (!anterior || estrelas > anterior.estrelas) {
    p.concluidos[desafio] = { estrelas, quando: new Date().toISOString() };
  }
  guardar(p);
  anunciar({ tipo: 'conclusao', desafio, conclusao: p.concluidos[desafio] });
}

// Chave que identifica uma tentativa (a mesma resposta vinda de dois sítios conta uma vez).
export const chaveTentativa = (t: Pick<Tentativa, 'desafio' | 'passo' | 'quando'>) =>
  `${t.desafio}|${t.passo}|${Date.parse(t.quando)}`;

// Junta ao progresso deste browser o que veio de outro sítio (a conta).
// Tentativas: junta as que faltam. Concluídos: fica o melhor resultado.
// Devolve true se alguma coisa mudou.
export function juntarProgresso(tentativas: Tentativa[], concluidos: Record<string, Conclusao>): boolean {
  const p = lerProgresso();
  const vistas = new Set(p.tentativas.map(chaveTentativa));
  let mudou = false;
  for (const t of tentativas) {
    if (!vistas.has(chaveTentativa(t))) {
      p.tentativas.push(t);
      vistas.add(chaveTentativa(t));
      mudou = true;
    }
  }
  for (const [desafio, c] of Object.entries(concluidos)) {
    const local = p.concluidos[desafio];
    if (!local || c.estrelas > local.estrelas) {
      p.concluidos[desafio] = c;
      mudou = true;
    }
  }
  if (mudou) {
    p.tentativas.sort((a, b) => Date.parse(a.quando) - Date.parse(b.quando));
    guardar(p);
  }
  return mudou;
}
