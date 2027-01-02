-- Esquema de Pasada. Se pega en Supabase: SQL Editor -> New query -> Run.
-- Solo estructura y permisos: acá no hay datos de nadie.

-- 1) Tablas -----------------------------------------------------------

create table public.perfiles (
  id     uuid primary key references auth.users (id) on delete cascade,
  nombre text not null
);

-- Se carga a mano desde Supabase. Desde la app no se puede escribir.
create table public.entrenadores (
  perfil_id uuid primary key references public.perfiles (id) on delete cascade
);

create table public.pasadas (
  id          uuid primary key,  -- lo crea el celular (crypto.randomUUID)
  perfil_id   uuid not null references public.perfiles (id) on delete cascade,
  fecha       date not null,
  pileta_m    smallint not null check (pileta_m in (25, 50)),
  contexto    text not null check (contexto in ('entrenamiento', 'competencia')),
  estilo      text not null check (estilo in ('crol', 'espalda', 'pecho', 'mariposa', 'combinado')),
  tipo        text not null check (tipo in ('completo', 'brazada', 'patada')),
  distancia_m integer not null check (distancia_m > 0),
  materiales  text[] not null default '{}',   -- '{}' = sin material
  tiempo_cs   integer not null check (tiempo_cs > 0),  -- centésimas: 1:05.32 = 6532
  parciales   integer[] not null default '{}', -- puede tener null para los que quedaron vacíos
  comentarios text not null default '',
  -- solo materiales que existen
  constraint materiales_validos check (
    materiales <@ array['aletas','manoplas','snorkel','paracaidas','pull_buoy','tabla','liga']
  ),
  -- en competencia no hay material ni brazada/patada
  constraint competencia_completa check (
    contexto = 'entrenamiento' or (tipo = 'completo' and materiales = '{}')
  )
);

-- Para pedir "mis pasadas" y compararlas rápido
create index pasadas_perfil_fecha_idx on public.pasadas (perfil_id, fecha);

-- 2) Función para saber si quien consulta es entrenador ---------------
-- security definer: la tabla entrenadores no se puede leer desde la app,
-- pero esta función sí puede mirarla y contestar solo "sí" o "no".

create function public.es_entrenador()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.entrenadores where perfil_id = (select auth.uid())
  );
$$;

-- 2b) Permisos de tabla -------------------------------------------------
-- Son dos capas: primero el permiso de tabla (GRANT) y después las reglas por fila (RLS).
-- Sin el GRANT, Postgres rechaza todo con "permission denied" (error 42501),
-- aunque la política RLS lo permita. Se da solo lo necesario al rol "authenticated"
-- (usuarios con sesión). "anon" (sin sesión) no recibe nada.
-- perfiles: el entrenador no edita perfiles ajenos, y la política ya lo limita a los suyos.
grant select, insert, update on public.perfiles to authenticated;
-- pasadas: el nadador ve, carga, corrige y borra las suyas (RLS filtra cuáles).
grant select, insert, update, delete on public.pasadas to authenticated;
-- entrenadores: sin permisos a propósito. Solo se carga a mano desde Supabase.

-- 3) Row Level Security ------------------------------------------------

alter table public.perfiles     enable row level security;
alter table public.entrenadores enable row level security;
alter table public.pasadas      enable row level security;

-- perfiles: cada uno ve y edita el suyo; el entrenador ve todos
create policy "ver mi perfil o todos si soy entrenador"
  on public.perfiles for select
  using (id = (select auth.uid()) or public.es_entrenador());

create policy "crear mi perfil"
  on public.perfiles for insert
  with check (id = (select auth.uid()));

create policy "corregir mi perfil"
  on public.perfiles for update
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- entrenadores: sin políticas = desde la app nadie la lee ni la escribe.

-- pasadas: cada nadador ve, carga, corrige y borra solo las suyas.
-- El entrenador solo puede VER las de todos (no hay política de escritura para él).
create policy "ver mis pasadas o todas si soy entrenador"
  on public.pasadas for select
  using (perfil_id = (select auth.uid()) or public.es_entrenador());

create policy "cargar mis pasadas"
  on public.pasadas for insert
  with check (perfil_id = (select auth.uid()));

create policy "corregir mis pasadas"
  on public.pasadas for update
  using (perfil_id = (select auth.uid()))
  with check (perfil_id = (select auth.uid()));

create policy "borrar mis pasadas"
  on public.pasadas for delete
  using (perfil_id = (select auth.uid()));
