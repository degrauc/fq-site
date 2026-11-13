-- deGRAU °C: estrutura inicial da base de dados (contas, grupos, desafio diário, ranking).
-- Decisões em docs/visao-produto.md (registo de 2026-11-12).
--
-- Regras gerais:
-- - Todas as tabelas têm RLS (regras de acesso por linha) ligado.
-- - O browser nunca escreve diretamente nas tabelas sensíveis: usa funções
--   (criar_grupo, entrar_no_grupo, concluir_desafio_diario, denunciar_nome)
--   que verificam tudo no servidor.
-- - Quem não tem sessão iniciada ("anon") não vê nada.
-- - A equipa vê e gere tudo pelo painel do Supabase (que ignora o RLS).

-- ───────────────────────── Utilitários ─────────────────────────

-- Dia de hoje em Lisboa (o dia muda à meia-noite de Lisboa).
create function public.hoje_lisboa() returns date
language sql stable set search_path = ''
as $$ select (now() at time zone 'Europe/Lisbon')::date $$;

-- Palavras proibidas em nomes de alunos e de grupos. Só a equipa lhe mexe
-- (pelo painel). "inteira = true" só apanha a palavra isolada (evita, por
-- exemplo, apanhar "puta" dentro de "computador").
create table public.palavras_proibidas (
  palavra text primary key check (palavra = lower(palavra)),
  inteira boolean not null default false
);
alter table public.palavras_proibidas enable row level security;
revoke all on public.palavras_proibidas from anon, authenticated;

insert into public.palavras_proibidas (palavra, inteira) values
  ('caralho', false), ('merda', false), ('cabrao', false), ('paneleiro', false),
  ('filhodaputa', false), ('putedo', false), ('foder', false), ('fodase', false),
  ('puta', true), ('cona', true), ('pila', true), ('foda', true), ('cu', true),
  ('porra', true), ('crl', true), ('fdp', true), ('pqp', true), ('vsf', true),
  ('otario', true), ('idiota', true), ('estupido', true), ('burro', true),
  ('nazi', false), ('hitler', false);

-- Um nome (de aluno ou de grupo) é aceitável se:
-- tem 3 a 20 caracteres; só letras (com acentos), algarismos, espaço, _ . -;
-- não parece um email ou um link; não contém palavras proibidas.
create function public.nome_aceitavel(n text) returns boolean
language plpgsql stable security definer set search_path = ''
as $$
declare
  limpo text;
  so_letras text;
begin
  if n is null or char_length(btrim(n)) not between 3 and 20 then return false; end if;
  if n !~ '^[A-Za-zÀ-ÖØ-öø-ÿ0-9 _.-]+$' then return false; end if;

  limpo := lower(translate(n,
    'ÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑáàâãäéèêëíìîïóòôõöúùûüçñ',
    'AAAAAEEEEIIIIOOOOOUUUUCNaaaaaeeeeiiiiooooouuuucn'));
  if limpo ~ '(www|https?|\.(com|pt|net|org|br)\M)' then return false; end if;

  -- Versão só com letras, desfazendo truques como "m3rd4" ou "c.a.r.a.l.h.o".
  so_letras := regexp_replace(translate(limpo, '01345', 'oieas'), '[^a-z]', '', 'g');

  if exists (
    select 1 from public.palavras_proibidas p
    where (p.inteira and limpo ~ ('(^|[^a-z])' || p.palavra || '($|[^a-z])'))
       or (not p.inteira and position(p.palavra in so_letras) > 0)
  ) then return false; end if;

  return true;
end $$;

-- ───────────────────────── Perfis ─────────────────────────
-- Um perfil por conta. O email e a palavra-passe ficam no sistema de contas
-- do Supabase (auth.users), não aqui.

create table public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null check (char_length(nome) between 3 and 20),
  -- Fica true quando alguém denuncia o nome; só a equipa o volta a pôr a false.
  nome_escondido boolean not null default false,
  -- Quando o aluno marcou "Tenho 13 anos ou mais".
  idade_confirmada_em timestamptz not null,
  criado_em timestamptz not null default now()
);
create unique index perfis_nome_unico on public.perfis (lower(nome));

create function public.validar_nome_perfil() returns trigger
language plpgsql set search_path = ''
as $$
begin
  new.nome := btrim(new.nome);
  if not public.nome_aceitavel(new.nome) then
    raise exception 'nome_invalido' using errcode = '22023';
  end if;
  return new;
end $$;

create trigger validar_nome
before insert or update of nome on public.perfis
for each row execute function public.validar_nome_perfil();

alter table public.perfis enable row level security;
-- O aluno só lê o seu próprio perfil; os nomes dos outros vêm das funções de ranking.
create policy "ler o meu perfil" on public.perfis
  for select to authenticated using (id = (select auth.uid()));
create policy "criar o meu perfil" on public.perfis
  for insert to authenticated with check (id = (select auth.uid()));
create policy "mudar o meu nome" on public.perfis
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- O aluno só pode escrever estas colunas (não pode, por exemplo, "desesconder" o nome).
revoke all on public.perfis from anon, authenticated;
grant select on public.perfis to authenticated;
grant insert (id, nome, idade_confirmada_em) on public.perfis to authenticated;
grant update (nome) on public.perfis to authenticated;

-- ───────────────────────── Grupos ─────────────────────────

create table public.grupos (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 3 and 20),
  codigo text not null unique check (codigo ~ '^[A-Z2-9]{6}$'),
  criado_por uuid not null references public.perfis (id) on delete cascade,
  criado_em timestamptz not null default now()
);

create table public.membros (
  grupo_id uuid not null references public.grupos (id) on delete cascade,
  aluno_id uuid not null references public.perfis (id) on delete cascade,
  entrou_em timestamptz not null default now(),
  primary key (grupo_id, aluno_id)
);
create index membros_aluno on public.membros (aluno_id);

-- Usada nas regras de acesso (security definer evita que a regra se chame a si própria).
create function public.sou_membro(g uuid) returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.membros where grupo_id = g and aluno_id = (select auth.uid())) $$;

alter table public.grupos enable row level security;
alter table public.membros enable row level security;

create policy "ver os meus grupos" on public.grupos
  for select to authenticated using (public.sou_membro(id));
create policy "ver os membros dos meus grupos" on public.membros
  for select to authenticated using (public.sou_membro(grupo_id));
create policy "sair de um grupo" on public.membros
  for delete to authenticated using (aluno_id = (select auth.uid()));

revoke all on public.grupos, public.membros from anon, authenticated;
grant select on public.grupos to authenticated;
grant select, delete on public.membros to authenticated;

-- Código de 6 caracteres sem letras que se confundem (sem I, O, 0, 1).
create function public.gerar_codigo() returns text
language plpgsql volatile set search_path = ''
as $$
declare
  letras constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c text;
begin
  loop
    c := '';
    for i in 1..6 loop
      c := c || substr(letras, 1 + floor(random() * length(letras))::int, 1);
    end loop;
    exit when not exists (select 1 from public.grupos where codigo = c);
  end loop;
  return c;
end $$;

-- Cria um grupo, põe lá quem o criou e devolve o código para partilhar.
create function public.criar_grupo(nome_grupo text) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
  g uuid;
  c text;
begin
  if eu is null or not exists (select 1 from public.perfis where id = eu) then
    raise exception 'sem_perfil';
  end if;
  if not public.nome_aceitavel(nome_grupo) then
    raise exception 'nome_invalido' using errcode = '22023';
  end if;
  if (select count(*) from public.grupos where criado_por = eu) >= 10 then
    raise exception 'grupos_a_mais';
  end if;
  c := public.gerar_codigo();
  insert into public.grupos (nome, codigo, criado_por) values (btrim(nome_grupo), c, eu) returning id into g;
  insert into public.membros (grupo_id, aluno_id) values (g, eu);
  return c;
end $$;

-- Entra num grupo com o código (maiúsculas/minúsculas e espaços não importam).
create function public.entrar_no_grupo(codigo_grupo text) returns uuid
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
  g uuid;
begin
  if eu is null or not exists (select 1 from public.perfis where id = eu) then
    raise exception 'sem_perfil';
  end if;
  select id into g from public.grupos where codigo = upper(btrim(codigo_grupo));
  if g is null then
    raise exception 'codigo_invalido';
  end if;
  insert into public.membros (grupo_id, aluno_id) values (g, eu) on conflict do nothing;
  return g;
end $$;

-- ───────────────────────── Desafio diário ─────────────────────────
-- Um desafio novo por dia, igual para todos. Só aparece no seu dia (ou depois),
-- só a quem tem sessão iniciada, e só se tiver sido revisto.

create table public.desafios_diarios (
  dia date primary key,
  slug text not null unique,
  conteudo jsonb not null, -- o desafio, no mesmo formato dos ficheiros .md
  revisto boolean not null default false
);

alter table public.desafios_diarios enable row level security;
create policy "ver desafios diários já abertos" on public.desafios_diarios
  for select to authenticated using (revisto and dia <= public.hoje_lisboa());
revoke all on public.desafios_diarios from anon, authenticated;
grant select on public.desafios_diarios to authenticated;

-- "O aluno X concluiu o desafio do dia Y". Uma linha por aluno por dia, no máximo.
create table public.conclusoes (
  aluno_id uuid not null references public.perfis (id) on delete cascade,
  dia date not null references public.desafios_diarios (dia),
  estrelas smallint not null check (estrelas between 0 and 3),
  concluido_em timestamptz not null default now(),
  primary key (aluno_id, dia)
);
create index conclusoes_dia on public.conclusoes (dia);

alter table public.conclusoes enable row level security;
create policy "ver as minhas conclusões" on public.conclusoes
  for select to authenticated using (aluno_id = (select auth.uid()));
revoke all on public.conclusoes from anon, authenticated;
grant select on public.conclusoes to authenticated;

-- Regista a conclusão do desafio de HOJE. Devolve true se ganhou o ponto agora,
-- false se já o tinha ganho hoje. É a única forma de ganhar pontos.
create function public.concluir_desafio_diario(estrelas int) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
  hoje date := public.hoje_lisboa();
  n int;
begin
  if eu is null or not exists (select 1 from public.perfis where id = eu) then
    raise exception 'sem_perfil';
  end if;
  if not exists (select 1 from public.desafios_diarios where dia = hoje and revisto) then
    raise exception 'sem_desafio_hoje';
  end if;
  insert into public.conclusoes (aluno_id, dia, estrelas)
  values (eu, hoje, least(greatest(coalesce(estrelas, 0), 0), 3))
  on conflict do nothing;
  get diagnostics n = row_count;
  return n > 0;
end $$;

-- ───────────────────────── Ranking ─────────────────────────
-- Total de desafios diários concluídos desde sempre. Só para quem tem sessão.
-- Devolve os primeiros (até 100) e, sempre, a linha de quem pergunta.
-- Nomes denunciados aparecem como "Nome escondido".

create function public.ranking_geral(limite int default 50)
returns table (posicao bigint, aluno uuid, nome text, total bigint, sou_eu boolean)
language sql stable security definer set search_path = ''
as $$
  with t as (
    select p.id,
           case when p.nome_escondido then 'Nome escondido' else p.nome end as nome,
           count(c.dia) as total
    from public.perfis p
    left join public.conclusoes c on c.aluno_id = p.id
    group by p.id
  ), r as (
    select rank() over (order by t.total desc) as posicao, t.id, t.nome, t.total
    from t
    where t.total > 0 or t.id = (select auth.uid())
  )
  select r.posicao, r.id, r.nome, r.total, r.id = (select auth.uid())
  from r
  where (select auth.uid()) is not null
    and (r.posicao <= least(limite, 100) or r.id = (select auth.uid()))
  order by r.posicao, r.nome;
$$;

-- O mesmo, só com os membros de um grupo (e só para quem é membro).
create function public.ranking_grupo(grupo uuid)
returns table (posicao bigint, aluno uuid, nome text, total bigint, sou_eu boolean)
language sql stable security definer set search_path = ''
as $$
  with t as (
    select p.id,
           case when p.nome_escondido then 'Nome escondido' else p.nome end as nome,
           count(c.dia) as total
    from public.membros m
    join public.perfis p on p.id = m.aluno_id
    left join public.conclusoes c on c.aluno_id = p.id
    where m.grupo_id = grupo
    group by p.id
  )
  select rank() over (order by t.total desc), t.id, t.nome, t.total, t.id = (select auth.uid())
  from t
  where public.sou_membro(grupo)
  order by 1, t.nome;
$$;

-- ───────────────────────── Denúncias ─────────────────────────
-- Denunciar um nome esconde-o logo ("Nome escondido") até a equipa o rever.
-- A equipa vê as denúncias no painel do Supabase.

create table public.denuncias (
  id bigint generated always as identity primary key,
  denunciado uuid not null references public.perfis (id) on delete cascade,
  denunciante uuid not null references public.perfis (id) on delete cascade,
  criada_em timestamptz not null default now(),
  unique (denunciado, denunciante)
);
alter table public.denuncias enable row level security;
revoke all on public.denuncias from anon, authenticated;

create function public.denunciar_nome(aluno uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
begin
  if eu is null or not exists (select 1 from public.perfis where id = eu) then
    raise exception 'sem_perfil';
  end if;
  if aluno = eu then return; end if;
  insert into public.denuncias (denunciado, denunciante) values (aluno, eu) on conflict do nothing;
  update public.perfis set nome_escondido = true where id = aluno;
end $$;

-- ───────────────────────── Quem pode chamar as funções ─────────────────────────

revoke execute on function
  public.hoje_lisboa(), public.nome_aceitavel(text), public.validar_nome_perfil(),
  public.sou_membro(uuid), public.gerar_codigo(), public.criar_grupo(text),
  public.entrar_no_grupo(text), public.concluir_desafio_diario(int),
  public.ranking_geral(int), public.ranking_grupo(uuid), public.denunciar_nome(uuid)
from public, anon;

grant execute on function
  public.hoje_lisboa(), public.nome_aceitavel(text), public.sou_membro(uuid),
  public.criar_grupo(text), public.entrar_no_grupo(text), public.concluir_desafio_diario(int),
  public.ranking_geral(int), public.ranking_grupo(uuid), public.denunciar_nome(uuid)
to authenticated;
