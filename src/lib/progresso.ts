// Guarda o progresso do aluno no próprio browser (localStorage).
// Nada sai do computador do aluno. O formato é fixo e versionado para,
// mais tarde (fase B), poder ser copiado tal e qual para uma base de dados:
// cada Tentativa corresponde a uma linha de uma tabela "tentativas".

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

export function registarTentativa(t: Omit<Tentativa, 'quando'>) {
  const p = lerProgresso();
  p.tentativas.push({ ...t, quando: new Date().toISOString() });
  guardar(p);
}

export function apagarProgresso() {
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
}
