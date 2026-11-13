-- deGRAU °C: estrutura inicial da base de dados (contas, desafio diário, ranking).
-- Decisões em docs/visao-produto.md (registo de 2026-11-12 e 2026-11-13).
--
-- Regras para esta base de dados aguentar mudanças:
-- 1. Acrescentar é barato; mudar identidades é caro. As identidades
--    (chaves primárias e o que as outras tabelas referem) ficam certas desde já.
-- 2. Guardar factos, nunca pontuações. O ranking calcula-se a partir dos factos;
--    se as regras mudarem, muda-se a função, e o histórico continua válido.
-- 3. O site fala com a base de dados por funções com nome fixo
--    (desafios_de_hoje, concluir_desafio_diario, ranking_geral, denunciar_nome)
--    e por poucas tabelas do próprio aluno. Por trás, as tabelas podem mudar.
--
-- Segurança: todas as tabelas têm RLS ligado; quem não tem sessão ("anon")
-- não vê nada; a equipa gere tudo pelo painel do Supabase.

-- ───────────────────────── Utilitários ─────────────────────────

-- Dia de hoje em Lisboa (o dia muda à meia-noite de Lisboa).
create function public.hoje_lisboa() returns date
language sql stable set search_path = ''
as $$ select (now() at time zone 'Europe/Lisbon')::date $$;

-- Palavras proibidas em nomes. Só a equipa lhe mexe (pelo painel).
-- "inteira = true" só apanha a palavra isolada (não apanha "puta" em "computador").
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

-- Um nome é aceitável se: tem 3 a 20 caracteres; só letras (com acentos),
-- algarismos, espaço, _ . -; não parece um email ou um link; não tem palavras proibidas.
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

-- ───────────────────────── Disciplinas ─────────────────────────
-- Os ids nunca mudam (como os de competencias.json). Uma disciplina nova é
-- uma linha nova; "ativa = false" quer dizer "em breve".

create table public.disciplinas (
  id text primary key check (id ~ '^[a-z0-9-]+$'),
  nome text not null,
  ativa boolean not null default false
);
alter table public.disciplinas enable row level security;
create policy "ver disciplinas" on public.disciplinas for select to authenticated using (true);
revoke all on public.disciplinas from anon, authenticated;
grant select on public.disciplinas to authenticated;

insert into public.disciplinas (id, nome, ativa) values
  ('fq', 'Física e Química A', true),
  ('mat', 'Matemática A', false);

-- ───────────────────────── Perfis ─────────────────────────
-- Um perfil por conta. O email e a palavra-passe ficam no sistema de contas
-- do Supabase (auth.users), não aqui.

create table public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null check (char_length(nome) between 3 and 20),
  -- Ano em que o aluno está agora. Muda de um ano letivo para o outro; o
  -- histórico não se perde porque cada conclusão guarda o ano em que foi feita.
  ano smallint not null check (ano in (10, 11)),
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
-- O aluno só lê o seu próprio perfil; os nomes dos outros vêm do ranking.
create policy "ler o meu perfil" on public.perfis
  for select to authenticated using (id = (select auth.uid()));
create policy "criar o meu perfil" on public.perfis
  for insert to authenticated with check (id = (select auth.uid()));
create policy "mudar o meu perfil" on public.perfis
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Só estas colunas são do aluno (não pode, por exemplo, "desesconder" o nome).
revoke all on public.perfis from anon, authenticated;
grant select on public.perfis to authenticated;
grant insert (id, nome, ano, idade_confirmada_em) on public.perfis to authenticated;
grant update (nome, ano) on public.perfis to authenticated;

-- Disciplinas que o aluno estuda (decide que desafios diários recebe).
create table public.aluno_disciplinas (
  aluno_id uuid not null references public.perfis (id) on delete cascade,
  disciplina text not null references public.disciplinas (id),
  primary key (aluno_id, disciplina)
);

alter table public.aluno_disciplinas enable row level security;
create policy "ver as minhas disciplinas" on public.aluno_disciplinas
  for select to authenticated using (aluno_id = (select auth.uid()));
create policy "juntar uma disciplina ativa" on public.aluno_disciplinas
  for insert to authenticated with check (
    aluno_id = (select auth.uid())
    and exists (select 1 from public.disciplinas d where d.id = disciplina and d.ativa)
  );
create policy "tirar uma disciplina" on public.aluno_disciplinas
  for delete to authenticated using (aluno_id = (select auth.uid()));
revoke all on public.aluno_disciplinas from anon, authenticated;
grant select, insert, delete on public.aluno_disciplinas to authenticated;

-- ───────────────────────── Desafio diário ─────────────────────────
-- Dois conceitos separados:
-- - desafios_diarios: O DESAFIO (o conteúdo), com id próprio, para uma disciplina e um ano.
-- - calendario: QUANDO sai (que desafio sai em que dia, para que disciplina e ano).
-- Assim pode corrigir-se o calendário sem perder histórico, e cada dia tem
-- um desafio por disciplina e por ano.

create table public.desafios_diarios (
  id text primary key check (id ~ '^[a-z0-9-]+$'), -- como o nome do ficheiro .md
  disciplina text not null references public.disciplinas (id),
  ano smallint not null check (ano in (10, 11)),
  formato smallint not null default 1, -- versão do formato de "conteudo"
  conteudo jsonb not null,             -- o desafio, no mesmo formato dos ficheiros .md
  revisto boolean not null default false,
  criado_em timestamptz not null default now(),
  unique (id, disciplina, ano) -- para o calendário garantir que o desafio é desse ano e disciplina
);

create table public.calendario (
  dia date not null,
  disciplina text not null,
  ano smallint not null,
  desafio text not null,
  primary key (dia, disciplina, ano),
  foreign key (desafio, disciplina, ano) references public.desafios_diarios (id, disciplina, ano)
);

alter table public.desafios_diarios enable row level security;
alter table public.calendario enable row level security;
-- Os alunos não leem estas tabelas diretamente: usam desafios_de_hoje().
revoke all on public.desafios_diarios, public.calendario from anon, authenticated;

-- "O aluno X concluiu o desafio diário de disciplina D no dia Y". Factos, não pontos.
-- No máximo uma conclusão por aluno, por dia, por disciplina.
create table public.conclusoes (
  aluno_id uuid not null references public.perfis (id) on delete cascade,
  dia date not null,
  disciplina text not null,
  ano smallint not null,      -- o ano do aluno quando concluiu
  desafio text not null references public.desafios_diarios (id), -- o que fez de facto
  estrelas smallint not null check (estrelas between 0 and 3), -- só para análise; o ranking não usa
  concluido_em timestamptz not null default now(),
  primary key (aluno_id, dia, disciplina),
  foreign key (dia, disciplina, ano) references public.calendario (dia, disciplina, ano)
);
create index conclusoes_dia on public.conclusoes (dia);

alter table public.conclusoes enable row level security;
create policy "ver as minhas conclusões" on public.conclusoes
  for select to authenticated using (aluno_id = (select auth.uid()));
revoke all on public.conclusoes from anon, authenticated;
grant select on public.conclusoes to authenticated;

-- Os desafios diários de hoje para quem pergunta: um por cada disciplina que
-- estuda, do seu ano, já revistos; e se já o concluiu.
create function public.desafios_de_hoje()
returns table (disciplina text, ano smallint, desafio text, formato smallint, conteudo jsonb, concluido boolean)
language sql stable security definer set search_path = ''
as $$
  select c.disciplina, c.ano, d.id, d.formato, d.conteudo,
         exists (select 1 from public.conclusoes x
                 where x.aluno_id = p.id and x.dia = c.dia and x.disciplina = c.disciplina)
  from public.perfis p
  join public.aluno_disciplinas ad on ad.aluno_id = p.id
  join public.disciplinas di on di.id = ad.disciplina and di.ativa
  join public.calendario c on c.dia = public.hoje_lisboa() and c.disciplina = ad.disciplina and c.ano = p.ano
  join public.desafios_diarios d on d.id = c.desafio and d.revisto
  where p.id = (select auth.uid())
  order by c.disciplina;
$$;

-- Regista a conclusão do desafio diário de HOJE, numa disciplina. Devolve true
-- se ganhou o ponto agora, false se já o tinha ganho hoje. É a única forma de
-- ganhar pontos.
create function public.concluir_desafio_diario(disciplina_id text, estrelas int) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := (select auth.uid());
  hoje date := public.hoje_lisboa();
  meu_ano smallint;
  d text;
  n int;
begin
  select ano into meu_ano from public.perfis where id = eu;
  if eu is null or meu_ano is null then
    raise exception 'sem_perfil';
  end if;
  if not exists (select 1 from public.aluno_disciplinas where aluno_id = eu and disciplina = disciplina_id) then
    raise exception 'disciplina_nao_escolhida';
  end if;
  select c.desafio into d
  from public.calendario c
  join public.desafios_diarios dd on dd.id = c.desafio and dd.revisto
  where c.dia = hoje and c.disciplina = disciplina_id and c.ano = meu_ano;
  if d is null then
    raise exception 'sem_desafio_hoje';
  end if;
  insert into public.conclusoes (aluno_id, dia, disciplina, ano, desafio, estrelas)
  values (eu, hoje, disciplina_id, meu_ano, d, least(greatest(coalesce(estrelas, 0), 0), 3))
  on conflict do nothing;
  get diagnostics n = row_count;
  return n > 0;
end $$;

-- ───────────────────────── Ranking ─────────────────────────
-- Total de desafios diários concluídos desde sempre (as estrelas não contam).
-- Só para quem tem sessão. Devolve os primeiros (até 100) e, sempre, a linha
-- de quem pergunta. Nomes denunciados aparecem como "Nome escondido".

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
  public.desafios_de_hoje(), public.concluir_desafio_diario(text, int),
  public.ranking_geral(int), public.denunciar_nome(uuid)
from public, anon;

grant execute on function
  public.hoje_lisboa(), public.nome_aceitavel(text),
  public.desafios_de_hoje(), public.concluir_desafio_diario(text, int),
  public.ranking_geral(int), public.denunciar_nome(uuid)
to authenticated;
