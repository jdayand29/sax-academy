# Migraciones de Supabase

Estrategia definida en DB-004 (`docs/implementation-backlog-v1.md`), resolviendo el gap
detectado en la auditoría de arquitectura ("no había estrategia de migraciones").

## Estado actual

Las migraciones en `supabase/migrations/` están escritas pero **todavía no aplicadas**
contra ningún proyecto real — están BLOCKED hasta que exista un proyecto Supabase de
desarrollo (ver INFRA-001).

- `0001_init.sql` — esquema inicial: `preferencias`, `leccion_completada`,
  `unidad_completada`, `sesion_de_practica`, `cancion_completada`, con sus índices
  (DB-001, DB-003).
- `0002_rls.sql` — Row Level Security sobre las 5 tablas (DB-002).

## Flujo para aplicar/crear migraciones (una vez exista el proyecto)

1. Instalar la Supabase CLI (`npm install -g supabase` o `brew install supabase/tap/supabase`).
2. `supabase link --project-ref <ref-del-proyecto-de-desarrollo>`.
3. `supabase db push` para aplicar las migraciones existentes.
4. Para un cambio de esquema nuevo: `supabase migration new <nombre>`, editar el archivo
   generado, y repetir `supabase db push`. Nunca editar una migración ya aplicada en
   producción — se crea una nueva.

## Regla de slugs (ADR-008, MODEL-005)

Ninguna columna de este esquema (`leccion_id`, `unidad_id`, `cancion_id`) es una foreign
key hacia el contenido — son slugs de texto que referencian `src/content/`. Una vez que
un slug tiene una fila real de usuario apuntándolo, no se renombra ni se reutiliza para
otro contenido.
