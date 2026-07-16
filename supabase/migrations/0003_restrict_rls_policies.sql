-- DB hardening (auditoría previa al primer push): las políticas "for all"
-- de 0002_rls.sql permitían UPDATE y DELETE donde no hacían falta.
--
-- - preferencias: sí necesita UPDATE (el usuario cambia su meta diaria,
--   tema, sonido) — se mantiene, pero se quita DELETE (no hay caso de uso
--   de borrar tus propias preferencias; el on delete cascade de auth.users
--   ya cubre la limpieza si se borra la cuenta).
-- - leccion_completada / unidad_completada / sesion_de_practica /
--   cancion_completada: son registros de logro, deben ser inmutables desde
--   el cliente. Se restringen a SELECT + INSERT únicamente. Sin esto, un
--   usuario autenticado podía reescribir su propio xp_otorgado o
--   completado_en con una llamada REST directa, sin necesidad de bypasear
--   RLS — una grieta de integridad real para un producto que promete no
--   mentir sobre el progreso.

drop policy "usuario administra sus propias preferencias" on preferencias;
drop policy "usuario administra sus propias lecciones completadas" on leccion_completada;
drop policy "usuario administra sus propias unidades completadas" on unidad_completada;
drop policy "usuario administra sus propias sesiones de practica" on sesion_de_practica;
drop policy "usuario administra sus propias canciones completadas" on cancion_completada;

-- preferencias: select + insert + update, sin delete.
create policy "select propias preferencias"
  on preferencias for select
  using (auth.uid() = usuario_id);

create policy "insert propias preferencias"
  on preferencias for insert
  with check (auth.uid() = usuario_id);

create policy "update propias preferencias"
  on preferencias for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

-- leccion_completada: select + insert únicamente, inmutable.
create policy "select propias lecciones completadas"
  on leccion_completada for select
  using (auth.uid() = usuario_id);

create policy "insert propias lecciones completadas"
  on leccion_completada for insert
  with check (auth.uid() = usuario_id);

-- unidad_completada: select + insert únicamente, inmutable.
create policy "select propias unidades completadas"
  on unidad_completada for select
  using (auth.uid() = usuario_id);

create policy "insert propias unidades completadas"
  on unidad_completada for insert
  with check (auth.uid() = usuario_id);

-- sesion_de_practica: select + insert únicamente, inmutable.
create policy "select propias sesiones de practica"
  on sesion_de_practica for select
  using (auth.uid() = usuario_id);

create policy "insert propias sesiones de practica"
  on sesion_de_practica for insert
  with check (auth.uid() = usuario_id);

-- cancion_completada: select + insert únicamente, inmutable.
create policy "select propias canciones completadas"
  on cancion_completada for select
  using (auth.uid() = usuario_id);

create policy "insert propias canciones completadas"
  on cancion_completada for insert
  with check (auth.uid() = usuario_id);
