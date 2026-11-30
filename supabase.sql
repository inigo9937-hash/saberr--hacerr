-- =====================================================================
--  Saber y Hacer · Base de datos compartida del foro (Supabase)
--  Cómo usarlo: Supabase → SQL Editor → New query → pega TODO → Run.
--  Se puede ejecutar más de una vez sin romper nada.
-- =====================================================================

-- ---------- 1. TABLAS ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null check (char_length(name) between 2 and 60),
  sector      text not null default 'Otro' check (sector in ('Educación','Salud','Inclusión','Nutrición','Otro')),
  role        text not null default '' check (char_length(role) <= 80),
  bio         text not null default '' check (char_length(bio) <= 600),
  aportar     jsonb not null default '[]'::jsonb,
  is_mod      boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid references auth.users(id) on delete set null,
  author      jsonb not null default '{}'::jsonb,
  title       text not null check (char_length(title) between 3 and 200),
  body        text not null check (char_length(body) between 3 and 8000),
  sector      text not null check (sector in ('Educación','Salud','Inclusión','Nutrición','Otro')),
  priority    text not null default 'Media' check (priority in ('Alta','Media','Baja')),
  status      text not null default 'Abierto' check (status in ('Abierto','En curso','Resuelto')),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.replies (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.posts(id) on delete cascade,
  author_id   uuid references auth.users(id) on delete set null,
  author      jsonb not null default '{}'::jsonb,
  type        text not null default 'Conocimiento' check (type in ('Conocimiento','Práctica')),
  body        text not null check (char_length(body) between 2 and 8000),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.offers (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid references auth.users(id) on delete set null,
  author      jsonb not null default '{}'::jsonb,
  title       text not null check (char_length(title) between 3 and 160),
  center      text not null check (char_length(center) between 2 and 160),
  sector      text not null check (sector in ('Educación','Salud','Inclusión','Nutrición','Otro')),
  location    text not null default '' check (char_length(location) <= 120),
  modality    text not null default 'Presencial' check (modality in ('Presencial','Remoto','Híbrido')),
  contract    text not null default '' check (char_length(contract) <= 60),
  salary      text not null default '' check (char_length(salary) <= 80),
  description text not null check (char_length(description) between 10 and 6000),
  contact     text not null check (char_length(contact) between 3 and 200),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.suggestions (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid references auth.users(id) on delete set null,
  author      jsonb not null default '{}'::jsonb,
  title       text not null check (char_length(title) between 3 and 160),
  category    text not null default 'Otro',
  body        text not null check (char_length(body) between 3 and 4000),
  status      text not null default 'Nueva' check (status in ('Nueva','En consideración','Aceptada','Implementada')),
  hidden      boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.suggestion_votes (
  suggestion_id uuid not null references public.suggestions(id) on delete cascade,
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at    timestamptz not null default now(),
  primary key (suggestion_id, user_id)
);

create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('post','reply','offer','suggestion')),
  target_id   uuid not null,
  reason      text not null default '' check (char_length(reason) <= 500),
  reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at  timestamptz not null default now()
);

create index if not exists replies_post_idx on public.replies(post_id);
create index if not exists posts_created_idx on public.posts(created_at desc);

-- ---------- 2. FUNCIONES AUXILIARES ----------
-- ¿La persona conectada es moderadora?
create or replace function public.syh_is_mod() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_mod from public.profiles where id = auth.uid()), false)
$$;

-- Al publicar: el autor SIEMPRE es la persona conectada (nadie puede suplantar a otra)
create or replace function public.syh_set_author() returns trigger
language plpgsql security definer set search_path = public as $$
declare p public.profiles%rowtype;
begin
  select * into p from public.profiles where id = auth.uid();
  if not found then
    raise exception 'Completa tu perfil antes de publicar';
  end if;
  new.author_id  := auth.uid();
  new.author     := jsonb_build_object('name', p.name, 'sector', p.sector, 'role', p.role, 'bio', p.bio);
  new.created_at := now();
  new.hidden     := false;
  -- Todo empieza en su estado inicial (la moderación lo cambia después)
  if tg_table_name = 'posts' then new.status := 'Abierto'; end if;
  if tg_table_name = 'suggestions' and not public.syh_is_mod() then new.status := 'Nueva'; end if;
  return new;
end $$;

-- Antispam: máximo 15 publicaciones por hora y tabla por persona
create or replace function public.syh_rate_limit() returns trigger
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  execute format('select count(*) from public.%I where author_id = $1 and created_at > now() - interval ''1 hour''', tg_table_name)
    into n using auth.uid();
  if n >= 15 then
    raise exception 'Has publicado mucho en poco tiempo. Inténtalo dentro de un rato.';
  end if;
  return new;
end $$;

-- Solo moderación puede ocultar/mostrar contenido (y cambiar estado de sugerencias)
create or replace function public.syh_guard_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if not public.syh_is_mod() then
    new.hidden := old.hidden;
    if tg_table_name = 'suggestions' then
      new.status := old.status;
    end if;
  end if;
  return new;
end $$;

-- ---------- 3. TRIGGERS ----------
do $$
declare t text;
begin
  foreach t in array array['posts','replies','offers','suggestions'] loop
    execute format('drop trigger if exists a_rate_limit on public.%I', t);
    execute format('create trigger a_rate_limit before insert on public.%I for each row execute function public.syh_rate_limit()', t);
    execute format('drop trigger if exists b_set_author on public.%I', t);
    execute format('create trigger b_set_author before insert on public.%I for each row execute function public.syh_set_author()', t);
    execute format('drop trigger if exists c_guard_update on public.%I', t);
    execute format('create trigger c_guard_update before update on public.%I for each row execute function public.syh_guard_update()', t);
  end loop;
end $$;

-- ---------- 4. PERMISOS EXPLÍCITOS ----------
-- Desde octubre de 2026 Supabase ya no da permisos automáticos a las tablas nuevas:
-- se conceden aquí, uno a uno (y RLS decide después qué filas ve cada persona).
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.posts, public.replies, public.offers,
                public.suggestions, public.suggestion_votes to anon, authenticated;
grant insert, delete on public.posts, public.replies, public.offers, public.suggestions to authenticated;
grant insert, delete on public.suggestion_votes to authenticated;
grant select, insert, delete on public.reports to authenticated;
grant execute on function public.syh_is_mod() to anon, authenticated;
do $$ begin
  execute 'grant all on all tables in schema public to service_role';
exception when undefined_object then null; end $$;

-- ---------- 5. SEGURIDAD (Row Level Security) ----------
alter table public.profiles         enable row level security;
alter table public.posts            enable row level security;
alter table public.replies          enable row level security;
alter table public.offers           enable row level security;
alter table public.suggestions      enable row level security;
alter table public.suggestion_votes enable row level security;
alter table public.reports          enable row level security;

-- Perfiles: todo el mundo puede verlos; cada persona crea/edita SOLO el suyo
drop policy if exists "perfiles_leer"   on public.profiles;
drop policy if exists "perfiles_crear"  on public.profiles;
drop policy if exists "perfiles_editar" on public.profiles;
create policy "perfiles_leer"   on public.profiles for select using (true);
create policy "perfiles_crear"  on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "perfiles_editar" on public.profiles for update to authenticated using (id = auth.uid());
-- Nadie puede darse a sí mismo permisos de moderación desde la web
revoke insert, update on public.profiles from anon, authenticated;
grant insert (id, name, sector, role, bio, aportar) on public.profiles to authenticated;
grant update (name, sector, role, bio, aportar)     on public.profiles to authenticated;

-- Publicaciones, respuestas, ofertas y sugerencias (mismo patrón)
do $$
declare t text;
begin
  foreach t in array array['posts','replies','offers','suggestions'] loop
    execute format('drop policy if exists "%s_leer" on public.%I', t, t);
    execute format('drop policy if exists "%s_crear" on public.%I', t, t);
    execute format('drop policy if exists "%s_editar" on public.%I', t, t);
    execute format('drop policy if exists "%s_borrar" on public.%I', t, t);
    -- Leer: lo visible para todos; lo oculto solo su autor/a y moderación
    execute format('create policy "%s_leer" on public.%I for select using (hidden = false or author_id = auth.uid() or public.syh_is_mod())', t, t);
    -- Publicar: solo personas registradas (el autor lo fija el trigger)
    execute format('create policy "%s_crear" on public.%I for insert to authenticated with check (author_id = auth.uid())', t, t);
    -- Editar/borrar: su autor/a o moderación
    execute format('create policy "%s_editar" on public.%I for update to authenticated using (author_id = auth.uid() or public.syh_is_mod())', t, t);
    execute format('create policy "%s_borrar" on public.%I for delete to authenticated using (author_id = auth.uid() or public.syh_is_mod())', t, t);
    execute format('revoke update on public.%I from anon, authenticated', t);
  end loop;
end $$;
grant update (title, body, sector, priority, status, hidden) on public.posts to authenticated;
grant update (body, type, hidden)                            on public.replies to authenticated;
grant update (title, center, sector, location, modality, contract, salary, description, contact, hidden) on public.offers to authenticated;
grant update (title, category, body, status, hidden)         on public.suggestions to authenticated;

-- Votos de sugerencias: cada persona gestiona solo sus votos
drop policy if exists "votos_leer"   on public.suggestion_votes;
drop policy if exists "votos_crear"  on public.suggestion_votes;
drop policy if exists "votos_borrar" on public.suggestion_votes;
create policy "votos_leer"   on public.suggestion_votes for select using (true);
create policy "votos_crear"  on public.suggestion_votes for insert to authenticated with check (user_id = auth.uid());
create policy "votos_borrar" on public.suggestion_votes for delete to authenticated using (user_id = auth.uid());

-- Denuncias: cualquiera registrado denuncia; solo moderación las ve y las cierra
drop policy if exists "denuncias_crear"  on public.reports;
drop policy if exists "denuncias_leer"   on public.reports;
drop policy if exists "denuncias_borrar" on public.reports;
create policy "denuncias_crear"  on public.reports for insert to authenticated with check (reporter_id = auth.uid());
create policy "denuncias_leer"   on public.reports for select to authenticated using (public.syh_is_mod());
create policy "denuncias_borrar" on public.reports for delete to authenticated using (public.syh_is_mod());

-- =====================================================================
--  6. HACERTE MODERADOR/A (ejecútalo DESPUÉS de registrarte en la web)
--  Cambia el correo por el tuyo, selecciona solo esta línea y pulsa Run:
--
--  update public.profiles set is_mod = true
--  where id = (select id from auth.users where email = 'weblaguntza@gmail.com');
-- =====================================================================
