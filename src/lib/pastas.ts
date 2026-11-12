// "As minhas pastas": pastas criadas pelo aluno, onde guarda desafios e notas escritas.
// Tal como o progresso (progresso.ts), fica tudo no próprio browser (localStorage):
// nada sai do computador do aluno. O formato é fixo e versionado para, na fase B,
// poder ser copiado para uma base de dados (uma tabela "pastas" e uma tabela "itens").

const CHAVE = 'fqemjogo:pastas';

// Cores possíveis (tokens --color-pasta-* em global.css). Os nomes ficam guardados: não mudar.
export const CORES = [
  'laranja', 'verde', 'malva', 'amarelo', 'ambar', 'gelo',
  'azul', 'lilas', 'pessego', 'rosa', 'ocre', 'menta',
] as const;
export type Cor = (typeof CORES)[number];

export interface ItemDesafio {
  tipo: 'desafio';
  id: string;
  desafio: string; // id do desafio (nome do ficheiro)
  quando: string; // data e hora em que foi guardado (ISO)
}

export interface ItemNota {
  tipo: 'nota';
  id: string;
  titulo: string;
  texto: string;
  quando: string; // criada (ISO)
  editada: string; // última alteração (ISO)
}

export type Item = ItemDesafio | ItemNota;

export interface Pasta {
  id: string;
  nome: string;
  cor: Cor;
  criada: string; // ISO
  itens: Item[];
}

export interface Pastas {
  versao: 1;
  pastas: Pasta[];
}

const agora = () => new Date().toISOString();

function novoId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}

// Quem ainda não tem pastas começa com uma, "Guardados", para poder guardar logo.
const inicial = (): Pastas => ({
  versao: 1,
  pastas: [{ id: novoId(), nome: 'Guardados', cor: 'azul', criada: agora(), itens: [] }],
});

// O localStorage pode não existir ou estar bloqueado (modo privado, etc.).
// Nesse caso as pastas funcionam durante a visita; só não ficam guardadas.
let semArmazenamento: Pastas | null = null;

export function lerPastas(): Pastas {
  if (semArmazenamento) return semArmazenamento;
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) {
      const p = JSON.parse(bruto);
      if (p?.versao === 1 && Array.isArray(p.pastas)) return p;
    }
    const p = inicial();
    guardar(p);
    return p;
  } catch {
    semArmazenamento = inicial();
    return semArmazenamento;
  }
}

function guardar(p: Pastas) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    semArmazenamento = p;
  }
}

// Lê, altera e volta a guardar. Devolve o que a função "mudar" devolver.
function alterar<T>(mudar: (p: Pastas) => T): T {
  const p = lerPastas();
  const r = mudar(p);
  guardar(p);
  return r;
}

const pastaDe = (p: Pastas, id: string) => p.pastas.find((x) => x.id === id);

export function obterPasta(id: string): Pasta | undefined {
  return pastaDe(lerPastas(), id);
}

// ---- pastas ----

export function criarPasta(nome: string, cor: Cor): Pasta {
  const pasta: Pasta = { id: novoId(), nome: nome.trim() || 'Sem nome', cor, criada: agora(), itens: [] };
  alterar((p) => p.pastas.push(pasta));
  return pasta;
}

export function editarPasta(id: string, mudancas: { nome?: string; cor?: Cor }) {
  alterar((p) => {
    const pasta = pastaDe(p, id);
    if (!pasta) return;
    if (mudancas.nome !== undefined) pasta.nome = mudancas.nome.trim() || pasta.nome;
    if (mudancas.cor) pasta.cor = mudancas.cor;
  });
}

export function apagarPasta(id: string) {
  alterar((p) => {
    p.pastas = p.pastas.filter((x) => x.id !== id);
  });
}

// ---- desafios ----

export function temDesafio(pasta: Pasta, desafio: string): boolean {
  return pasta.itens.some((i) => i.tipo === 'desafio' && i.desafio === desafio);
}

// Pastas onde este desafio está guardado.
export function pastasComDesafio(desafio: string): Pasta[] {
  return lerPastas().pastas.filter((p) => temDesafio(p, desafio));
}

// Põe o desafio na pasta, ou tira-o se já lá estiver. Devolve true se ficou guardado.
export function alternarDesafio(pastaId: string, desafio: string): boolean {
  return alterar((p) => {
    const pasta = pastaDe(p, pastaId);
    if (!pasta) return false;
    if (temDesafio(pasta, desafio)) {
      pasta.itens = pasta.itens.filter((i) => !(i.tipo === 'desafio' && i.desafio === desafio));
      return false;
    }
    pasta.itens.push({ tipo: 'desafio', id: novoId(), desafio, quando: agora() });
    return true;
  });
}

// ---- notas ----

export function criarNota(pastaId: string): ItemNota | undefined {
  return alterar((p) => {
    const pasta = pastaDe(p, pastaId);
    if (!pasta) return undefined;
    const nota: ItemNota = { tipo: 'nota', id: novoId(), titulo: '', texto: '', quando: agora(), editada: agora() };
    pasta.itens.push(nota);
    return nota;
  });
}

export function editarNota(pastaId: string, notaId: string, mudancas: { titulo?: string; texto?: string }) {
  alterar((p) => {
    const nota = pastaDe(p, pastaId)?.itens.find((i): i is ItemNota => i.tipo === 'nota' && i.id === notaId);
    if (!nota) return;
    if (mudancas.titulo !== undefined) nota.titulo = mudancas.titulo;
    if (mudancas.texto !== undefined) nota.texto = mudancas.texto;
    nota.editada = agora();
  });
}

// Tira um item (desafio ou nota) de uma pasta.
export function removerItem(pastaId: string, itemId: string) {
  alterar((p) => {
    const pasta = pastaDe(p, pastaId);
    if (pasta) pasta.itens = pasta.itens.filter((i) => i.id !== itemId);
  });
}
