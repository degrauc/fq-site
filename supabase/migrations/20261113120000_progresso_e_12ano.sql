-- deGRAU °C: segunda alteração da base de dados (só acrescenta; nada do que existe muda de identidade).
-- Decisões de 2026-11-13 em docs/visao-produto.md:
-- - o perfil aceita 10.º, 11.º e 12.º ano;
-- - com conta, o progresso (tentativas e desafios concluídos) passa para o servidor;
-- - o aluno pode apagar a conta (direito ao apagamento, RGPD);
-- - o formulário de criar conta pode perguntar se um nome está livre.

-- ───────────────────────── 12.º ano ─────────────────────────

alter table public.perfis drop constraint perfis_ano_check;
alter table public.perfis add constraint perfis_ano_check check (ano in (10, 11, 12));

alter table public.desafios_diarios drop constraint desafios_diarios_ano_check;
alter table public.desafios_diarios add constraint desafios_diarios_ano_check check (ano in (10, 11, 12));

-- ───────────────────────── Progresso ─────────────────────────
-- O mesmo formato que o browser já guarda (src/lib/progresso.ts), para a passagem ser uma cópia.

-- Cada resposta a um passo de um desafio da biblioteca. Factos: não se alteram.
create table public.tentativas (
  aluno_id uuid not null references public.perfis (id) on delete cascade,
  desafio text not null check (char_length(desafio) between 1 and 100),
  passo smallint not null check (passo between 0 and 50),
  competencia text not null check (char_length(competencia) between 1 and 100),
  correto boolean not null,
  dicas smallint not null check (dicas between 0 and 10),
  conceitos_errados text[] not null default '{}' check (cardinality(conceitos_errados) <= 20),
  resolucao_vista boolean not null default false,
  quando timestamptz not null,
  -- A mesma tentativa enviada duas vezes (por exemplo, de dois separadores) só fica uma vez.
  primary key (aluno_id, desafio, passo, quando)
);

alter table public.tentativas enable row level security;
create policy "ver as minhas tentativas" on public.tentativas
  for select to authenticated using (aluno_id = (select auth.uid()));
create policy "guardar as minhas tentativas" on public.tentativas
  for insert to authenticated with check (aluno_id = (select auth.uid()));
-- "Apagar o meu progresso" na página do perfil.
create policy "apagar as minhas tentativas" on public.tentativas
  for delete to authenticated using (aluno_id = (select auth.uid()));
revoke all on public.tentativas from anon, authenticated;
grant select, insert, delete on public.tentativas to authenticated;

-- Melhor resultado (estrelas) em cada desafio da biblioteca, como "concluidos" no browser.
create table public.desafios_concluidos (
  aluno_id uuid not null references public.perfis (id) on delete cascade,
  desafio text not null check (char_length(desafio) between 1 and 100),
  estrelas smallint not null check (estrelas between 0 and 3),
  quando timestamptz not null,
  primary key (aluno_id, desafio)
);

-- O melhor resultado nunca baixa (um dispositivo desatualizado pode enviar um valor pior).
create function public.manter_melhor_resultado() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if new.estrelas < old.estrelas then
    new.estrelas := old.estrelas;
    new.quando := old.quando;
  end if;
  return new;
end $$;
create trigger manter_melhor_resultado
before update on public.desafios_concluidos
for each row execute function public.manter_melhor_resultado();
revoke execute on function public.manter_melhor_resultado() from public, anon;

alter table public.desafios_concluidos enable row level security;
create policy "ver os meus concluídos" on public.desafios_concluidos
  for select to authenticated using (aluno_id = (select auth.uid()));
create policy "guardar os meus concluídos" on public.desafios_concluidos
  for insert to authenticated with check (aluno_id = (select auth.uid()));
create policy "melhorar os meus concluídos" on public.desafios_concluidos
  for update to authenticated using (aluno_id = (select auth.uid())) with check (aluno_id = (select auth.uid()));
create policy "apagar os meus concluídos" on public.desafios_concluidos
  for delete to authenticated using (aluno_id = (select auth.uid()));
revoke all on public.desafios_concluidos from anon, authenticated;
grant select, insert, update, delete on public.desafios_concluidos to authenticated;

-- ───────────────────────── Nome livre? ─────────────────────────
-- Para o formulário avisar antes de criar a conta. Devolve 'ok', 'invalido' ou 'ocupado'.
-- Pode ser chamada sem sessão (quem está a criar conta ainda não tem).
create function public.estado_nome(n text) returns text
language sql stable security definer set search_path = ''
as $$
  select case
    when not public.nome_aceitavel(n) then 'invalido'
    when exists (select 1 from public.perfis where lower(nome) = lower(btrim(n))) then 'ocupado'
    else 'ok'
  end
$$;

-- ───────────────────────── Apagar a conta ─────────────────────────
-- Apaga a conta de quem pergunta e, em cascata, o perfil, as disciplinas, as conclusões,
-- as tentativas, os concluídos e as denúncias feitas ou recebidas.
create function public.apagar_conta() returns void
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
begin
  if eu is null then
    raise exception 'sem_sessao';
  end if;
  delete from auth.users where id = eu;
end $$;

revoke execute on function public.estado_nome(text), public.apagar_conta() from public, anon;
grant execute on function public.estado_nome(text) to anon, authenticated;
grant execute on function public.apagar_conta() to authenticated;
