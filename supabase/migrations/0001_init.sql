-- DB-001 / DB-003 — esquema inicial de datos de usuario.
--
-- Contexto (docs/architecture-decisions-v1.md):
-- - ADR-004: la identidad (incluida la anónima) vive en auth.users, provisto
--   por Supabase Auth. No se crea una tabla de "Usuario" propia.
-- - ADR-005: cada evento de práctica guarda su propia zona horaria IANA
--   además del timestamp UTC — el "día lógico" para la racha se calcula
--   siempre convirtiendo ese UTC a esa zona horaria, nunca comparando
--   fechas UTC crudas.
-- - ADR-006: no existe una tabla "Progreso" agregada. El progreso se
--   calcula on-the-fly agregando estas tablas por usuario_id, por eso cada
--   una tiene un índice en esa columna.
-- - ADR-007/ADR-008: leccion_id, unidad_id y cancion_id son slugs de texto
--   que referencian contenido curado en código (src/content/), no filas de
--   otra tabla. Una vez que un slug tiene datos de usuario apuntándolo,
--   nunca se renombra ni se reutiliza.

create table if not exists preferencias (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  meta_diaria_minutos integer not null default 10,
  tema text not null default 'system' check (tema in ('light', 'dark', 'system')),
  sonido_metronomo text not null default 'click' check (sonido_metronomo in ('click', 'beep', 'wood')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists leccion_completada (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  leccion_id text not null,
  xp_otorgado integer not null default 10,
  completado_en timestamptz not null default now(),
  zona_horaria text not null
);

create index if not exists leccion_completada_usuario_id_idx
  on leccion_completada (usuario_id);

create table if not exists unidad_completada (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  unidad_id text not null,
  completado_en timestamptz not null default now(),
  zona_horaria text not null
);

create index if not exists unidad_completada_usuario_id_idx
  on unidad_completada (usuario_id);

create table if not exists sesion_de_practica (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  iniciada_en timestamptz not null,
  finalizada_en timestamptz not null default now(),
  duracion_minutos integer not null,
  lecciones_tocadas jsonb not null default '[]'::jsonb,
  zona_horaria text not null
);

create index if not exists sesion_de_practica_usuario_id_idx
  on sesion_de_practica (usuario_id);

create table if not exists cancion_completada (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  cancion_id text not null,
  completado_en timestamptz not null default now(),
  zona_horaria text not null
);

create index if not exists cancion_completada_usuario_id_idx
  on cancion_completada (usuario_id);
