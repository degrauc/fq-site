// Contas de aluno (Supabase): criar conta, entrar, sair, recuperar a palavra-passe,
// ver e mudar o perfil, apagar a conta.
//
// Corre no browser, com a chave pública (PUBLIC_SUPABASE_PUBLISHABLE_KEY). Quem protege
// os dados são as regras de acesso da base de dados (supabase/migrations/), não esta chave.
// Decisões: docs/visao-produto.md (registo de 2026-11-12 e 2026-11-13).

import { createClient, type SupabaseClient, type User, type AuthError } from '@supabase/supabase-js';
import { esquecerProgressoLocal } from './progresso';

// As contas só aparecem em testes (npm run dev) ou com PUBLIC_CONTAS=sim, até estarem
// prontas para alunos (Brevo, página de privacidade, Supabase Pro).
export const CONTAS_ATIVAS = import.meta.env.DEV || import.meta.env.PUBLIC_CONTAS === 'sim';

export type Ano = 10 | 11 | 12;
export const ANOS: Ano[] = [10, 11, 12];

// Disciplinas que se podem escolher hoje (os ids são os da tabela "disciplinas").
export const DISCIPLINAS = [
  { id: 'fq', nome: 'Física e Química A', ativa: true },
  { id: 'mat', nome: 'Matemática A', ativa: false },
] as const;

export interface Perfil {
  id: string;
  nome: string;
  ano: Ano;
  nome_escondido: boolean;
}

// Resultado das operações: ou corre bem, ou traz uma mensagem pronta a mostrar ao aluno.
export type Resultado<T = void> = { ok: true; valor: T } | { ok: false; erro: string; campo?: 'nome' | 'email' | 'palavra-passe' };
const bem = <T>(valor: T): Resultado<T> => ({ ok: true, valor });
const mal = (erro: string, campo?: 'nome' | 'email' | 'palavra-passe'): Resultado<never> => ({ ok: false, erro, campo });

export const MIN_PALAVRA_PASSE = 8;

let cliente: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (!cliente) {
    cliente = createClient(import.meta.env.PUBLIC_SUPABASE_URL, import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        // Os links dos emails (confirmar conta, nova palavra-passe) trazem a sessão no endereço.
        // "implicit" funciona mesmo que o aluno abra o email noutro dispositivo.
        detectSessionInUrl: true,
        flowType: 'implicit',
      },
    });
  }
  return cliente;
}

const endereco = (caminho: string) => new URL(caminho, window.location.origin).toString();

// Mensagens do Supabase (em inglês) traduzidas para o aluno.
function traduzir(e: AuthError | { message?: string; code?: string } | null | undefined): string {
  const m = (e?.message ?? '').toLowerCase();
  const c = (e as AuthError)?.code ?? '';
  if (c === 'invalid_credentials' || m.includes('invalid login credentials')) return 'Email ou palavra-passe errados.';
  if (c === 'email_not_confirmed' || m.includes('email not confirmed'))
    return 'Ainda não confirmaste o email. Abre o link que te enviámos (vê também no spam).';
  if (c === 'weak_password' || m.includes('password should')) return `A palavra-passe tem de ter pelo menos ${MIN_PALAVRA_PASSE} caracteres.`;
  if (c === 'same_password') return 'A nova palavra-passe tem de ser diferente da anterior.';
  if (c === 'over_email_send_rate_limit' || c === 'over_request_rate_limit' || m.includes('rate limit'))
    return 'Foram feitos demasiados pedidos. Espera uns minutos e tenta outra vez.';
  if (c === 'email_address_invalid' || m.includes('invalid format') || m.includes('email address')) return 'Este email não parece válido.';
  if (m.includes('failed to fetch') || m.includes('network')) return 'Sem ligação à internet. Tenta outra vez.';
  return 'Algo correu mal. Tenta outra vez daqui a pouco.';
}

// ───────────── Sessão ─────────────

export async function utilizadorAtual(): Promise<User | null> {
  const { data } = await supabase().auth.getSession();
  return data.session?.user ?? null;
}

// ───────────── Nome ─────────────

export type EstadoNome = 'ok' | 'invalido' | 'ocupado';

// Pergunta à base de dados se um nome é aceitável e está livre.
export async function estadoNome(nome: string): Promise<EstadoNome | null> {
  const { data, error } = await supabase().rpc('estado_nome', { n: nome });
  return error ? null : (data as EstadoNome);
}

export const MENSAGEM_NOME: Record<Exclude<EstadoNome, 'ok'>, string> = {
  invalido: 'Usa 3 a 20 letras, algarismos, espaços ou _ . - (sem palavrões, emails ou links).',
  ocupado: 'Este nome já está a ser usado. Escolhe outro.',
};

// ───────────── Criar conta ─────────────

export interface NovaConta {
  email: string;
  palavraPasse: string;
  nome: string;
  ano: Ano;
  disciplinas: string[];
}

// Cria a conta e envia o email de confirmação. O perfil (nome, ano, disciplinas) fica
// guardado com a conta e é criado na base de dados na primeira vez que o aluno entra.
export async function criarConta(c: NovaConta): Promise<Resultado> {
  if (c.palavraPasse.length < MIN_PALAVRA_PASSE)
    return mal(`A palavra-passe tem de ter pelo menos ${MIN_PALAVRA_PASSE} caracteres.`, 'palavra-passe');
  const estado = await estadoNome(c.nome);
  if (estado === null) return mal('Sem ligação à internet. Tenta outra vez.');
  if (estado !== 'ok') return mal(MENSAGEM_NOME[estado], 'nome');

  const { error } = await supabase().auth.signUp({
    email: c.email.trim(),
    password: c.palavraPasse,
    options: {
      emailRedirectTo: endereco('/conta/entrar?confirmada=1'),
      data: {
        nome: c.nome.trim(),
        ano: c.ano,
        disciplinas: c.disciplinas,
        idade_confirmada_em: new Date().toISOString(),
      },
    },
  });
  // Se o email já tiver conta, o Supabase não o diz (para ninguém descobrir que emails
  // estão registados); a página mostra a mesma mensagem em ambos os casos.
  return error ? mal(traduzir(error), m(error)) : bem(undefined);
}
const m = (e: AuthError) => (e.code === 'weak_password' ? 'palavra-passe' : e.code === 'email_address_invalid' ? 'email' : undefined);

// ───────────── Perfil ─────────────

export async function meuPerfil(): Promise<Perfil | null> {
  const u = await utilizadorAtual();
  if (!u) return null;
  const { data } = await supabase().from('perfis').select('id, nome, ano, nome_escondido').eq('id', u.id).maybeSingle();
  return (data as Perfil) ?? null;
}

// Na primeira entrada, cria o perfil com o que o aluno escreveu ao criar a conta.
// Se entretanto alguém ficou com o nome, devolve o erro no campo "nome" para a página pedir outro.
export async function garantirPerfil(nomeNovo?: string): Promise<Resultado<Perfil>> {
  const u = await utilizadorAtual();
  if (!u) return mal('A sessão terminou. Entra outra vez.');
  const existente = await meuPerfil();
  if (existente) return bem(existente);

  const meta = u.user_metadata ?? {};
  const nome = (nomeNovo ?? meta.nome ?? '').toString().trim();
  const ano = (ANOS as number[]).includes(Number(meta.ano)) ? (Number(meta.ano) as Ano) : 10;
  const { data, error } = await supabase()
    .from('perfis')
    .insert({ id: u.id, nome, ano, idade_confirmada_em: meta.idade_confirmada_em ?? new Date().toISOString() })
    .select('id, nome, ano, nome_escondido')
    .single();
  if (error) {
    if (error.code === '23505') return mal(MENSAGEM_NOME.ocupado, 'nome');
    if (error.message.includes('nome_invalido') || error.code === '22023' || error.code === '23514') return mal(MENSAGEM_NOME.invalido, 'nome');
    return mal(traduzir(error));
  }
  const disciplinas: string[] = Array.isArray(meta.disciplinas) ? meta.disciplinas : ['fq'];
  await definirDisciplinas(disciplinas);
  return bem(data as Perfil);
}

export async function atualizarPerfil(mudancas: { nome?: string; ano?: Ano }): Promise<Resultado> {
  const u = await utilizadorAtual();
  if (!u) return mal('A sessão terminou. Entra outra vez.');
  const { error } = await supabase().from('perfis').update(mudancas).eq('id', u.id);
  if (!error) return bem(undefined);
  if (error.code === '23505') return mal(MENSAGEM_NOME.ocupado, 'nome');
  if (error.message.includes('nome_invalido') || error.code === '22023') return mal(MENSAGEM_NOME.invalido, 'nome');
  return mal(traduzir(error));
}

export async function minhasDisciplinas(): Promise<string[]> {
  const { data } = await supabase().from('aluno_disciplinas').select('disciplina');
  return (data ?? []).map((d) => d.disciplina as string);
}

// Deixa o aluno exatamente com estas disciplinas (só as ativas podem ser escolhidas).
export async function definirDisciplinas(ids: string[]): Promise<Resultado> {
  const u = await utilizadorAtual();
  if (!u) return mal('A sessão terminou. Entra outra vez.');
  const ativas = new Set<string>(DISCIPLINAS.filter((d) => d.ativa).map((d) => d.id));
  const queridas = ids.filter((id) => ativas.has(id));
  const atuais = await minhasDisciplinas();
  const tirar = atuais.filter((d) => !queridas.includes(d));
  const juntar = queridas.filter((d) => !atuais.includes(d));
  if (tirar.length) {
    const { error } = await supabase().from('aluno_disciplinas').delete().in('disciplina', tirar).eq('aluno_id', u.id);
    if (error) return mal(traduzir(error));
  }
  if (juntar.length) {
    const { error } = await supabase().from('aluno_disciplinas').insert(juntar.map((disciplina) => ({ aluno_id: u.id, disciplina })));
    if (error) return mal(traduzir(error));
  }
  return bem(undefined);
}

// ───────────── Entrar e sair ─────────────

export async function entrar(email: string, palavraPasse: string): Promise<Resultado> {
  const { error } = await supabase().auth.signInWithPassword({ email: email.trim(), password: palavraPasse });
  return error ? mal(traduzir(error)) : bem(undefined);
}

// Termina a sessão e esquece o progresso neste browser (pode ser um computador
// partilhado). O progresso continua guardado na conta.
export async function sair(): Promise<void> {
  await supabase().auth.signOut();
  esquecerProgressoLocal();
  esquecerDono();
}

// ───────────── Palavra-passe ─────────────

export async function pedirNovaPalavraPasse(email: string): Promise<Resultado> {
  const { error } = await supabase().auth.resetPasswordForEmail(email.trim(), {
    redirectTo: endereco('/conta/nova-palavra-passe'),
  });
  return error ? mal(traduzir(error)) : bem(undefined);
}

export async function mudarPalavraPasse(nova: string): Promise<Resultado> {
  if (nova.length < MIN_PALAVRA_PASSE) return mal(`A palavra-passe tem de ter pelo menos ${MIN_PALAVRA_PASSE} caracteres.`, 'palavra-passe');
  const { error } = await supabase().auth.updateUser({ password: nova });
  return error ? mal(traduzir(error), 'palavra-passe') : bem(undefined);
}

// ───────────── Apagar a conta ─────────────

// Apaga a conta e tudo o que está guardado nela (perfil, progresso, conclusões).
export async function apagarConta(): Promise<Resultado> {
  const { error } = await supabase().rpc('apagar_conta');
  if (error) return mal(traduzir(error));
  await supabase().auth.signOut({ scope: 'local' });
  esquecerProgressoLocal();
  esquecerDono();
  return bem(undefined);
}

// ───────────── Dono do progresso local ─────────────
// Guarda a que conta pertence o progresso deste browser, para não misturar o progresso
// de duas pessoas que usem o mesmo computador.

const CHAVE_DONO = 'fqemjogo:dono';

export function lerDono(): string | null {
  try {
    return localStorage.getItem(CHAVE_DONO);
  } catch {
    return null;
  }
}
export function definirDono(id: string) {
  try {
    localStorage.setItem(CHAVE_DONO, id);
  } catch {
    /* sem armazenamento */
  }
}
function esquecerDono() {
  try {
    localStorage.removeItem(CHAVE_DONO);
  } catch {
    /* sem armazenamento */
  }
}
