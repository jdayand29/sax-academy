-- DB hardening (auditoría previa al primer push): sin estas restricciones,
-- nada a nivel de base de datos impedía que la misma lección/unidad/canción
-- se registrara completada dos veces para el mismo usuario, duplicando XP
-- ante un doble-tap en mala red o un futuro bug de aplicación. La lógica de
-- aplicación (BE-001) debe seguir revisando esto también, pero la base de
-- datos ahora lo garantiza como última línea de defensa.
--
-- sesion_de_practica NO recibe una restricción unique: una sesión de
-- práctica es un evento repetible (nada impide, ni debería impedir,
-- múltiples sesiones el mismo día), a diferencia de "completar la lección X"
-- o "completar la unidad Y", que son logros de una sola vez.

alter table leccion_completada
  add constraint leccion_completada_usuario_leccion_key
  unique (usuario_id, leccion_id);

alter table unidad_completada
  add constraint unidad_completada_usuario_unidad_key
  unique (usuario_id, unidad_id);

alter table cancion_completada
  add constraint cancion_completada_usuario_cancion_key
  unique (usuario_id, cancion_id);
