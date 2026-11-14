// Classes partilhadas pelos formulários das páginas de conta (tokens de global.css).
export const campo =
  'w-full rounded-xl border border-linha-forte bg-cartao px-4 py-3 text-[17px] text-tinta outline-none transition placeholder:text-tinta-suave/60 focus:border-primaria focus:ring-3 focus:ring-primaria/20 aria-[invalid=true]:border-errado';
export const rotulo = 'grid gap-1.5 text-[13px] font-medium text-tinta-suave';
export const ajuda = 'text-[13px] leading-snug text-tinta-suave';
export const botao =
  'inline-flex items-center justify-center rounded-full bg-primaria px-6 py-3 text-[17px] text-white transition hover:bg-primaria/90 disabled:pointer-events-none disabled:opacity-40';
export const botaoSecundario =
  'inline-flex items-center justify-center rounded-full bg-trilho px-5 py-2.5 text-[15px] text-tinta transition hover:bg-linha-forte disabled:opacity-40';
export const erro = 'rounded-xl bg-errado-suave px-4 py-3 text-[15px] leading-snug text-errado-texto';
export const sucesso = 'rounded-xl bg-certo-suave px-4 py-3 text-[15px] leading-snug text-certo';
export const ligacao = 'text-ligacao hover:underline';
// Escolhas em "comprimido" (ano, disciplinas): o input fica escondido e o rótulo muda de cor.
export const escolha =
  'cursor-pointer rounded-full bg-trilho px-4 py-2 text-[15px] text-tinta transition has-[:checked]:bg-primaria has-[:checked]:text-white has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primaria/30';
