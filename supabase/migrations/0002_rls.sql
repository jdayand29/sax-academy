-- DB-002 — Row Level Security: cada usuario (anónimo o real, ADR-004) solo
-- puede leer y escribir sus propias filas. auth.uid() funciona igual para
-- ambos casos porque un usuario anónimo ya tiene una fila real en
-- auth.users con un uuid estable.

alter table preferencias enable row level security;
alter table leccion_completada enable row level security;
alter table unidad_completada enable row level security;
alter table sesion_de_practica enable row level security;
alter table cancion_completada enable row level security;

create policy "usuario administra sus propias preferencias"
  on preferencias for all
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

create policy "usuario administra sus propias lecciones completadas"
  on leccion_completada for all
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

create policy "usuario administra sus propias unidades completadas"
  on unidad_completada for all
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

create policy "usuario administra sus propias sesiones de practica"
  on sesion_de_practica for all
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

create policy "usuario administra sus propias canciones completadas"
  on cancion_completada for all
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);
