# Sax Academy — Backlog técnico de implementación (MVP v1)

Backlog derivado de `docs/product-design-v1.md` (congelado) y `docs/architecture-decisions-v1.md` (congelado, 12 ADRs). Cada tarea referencia archivos reales del repo. No se listan tareas de diseño de UX que ya estén resueltas — donde una pantalla todavía no tiene wireframe aprobado, la tarea de Frontend lo marca explícitamente como prerequisito.

Convención de estimación (relativa, no calendario): **XS** < 1 día de trabajo enfocado, **S** ~1-2 días, **M** ~3-5 días, **L** ~1-2 semanas, **XL** > 2 semanas o requiere descomponerse antes de empezar.

---

## 1. Infraestructura

**INFRA-001 — Crear proyectos Supabase (dev + prod)**
*Objetivo:* tener dos entornos Supabase aislados antes de escribir cualquier migración.
*Descripción:* crear proyecto de desarrollo y proyecto de producción en Supabase, separados, según ADR-003.
*Dependencias:* ninguna.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* existen dos proyectos Supabase accesibles, con credenciales guardadas de forma segura (no en el repo).
*Riesgos:* ninguno relevante.
*Archivos:* ninguno (configuración externa).

**INFRA-002 — Instalar y configurar SDK de Supabase**
*Objetivo:* que el proyecto Next.js pueda hablar con Supabase.
*Descripción:* agregar `@supabase/supabase-js` y `@supabase/ssr` a `package.json`, configurar variables de entorno (`.env.local`, Vercel).
*Dependencias:* INFRA-001.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* `npm run build` sigue pasando con las nuevas dependencias instaladas.
*Riesgos:* ninguno relevante.
*Archivos:* `package.json`, `.env.local` (no versionado).

**INFRA-003 — Clientes Supabase browser/server**
*Objetivo:* una única fuente de verdad para instanciar el cliente de Supabase en cliente y en servidor.
*Descripción:* crear `lib/supabase/client.ts` (uso en Client Components) y `lib/supabase/server.ts` (uso en Server Components/Server Actions), según la estructura de carpetas aprobada en la arquitectura.
*Dependencias:* INFRA-002.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* ambos clientes se pueden importar y devuelven una sesión (anónima o real) sin errores en desarrollo.
*Riesgos:* confundir el cliente de servidor con el de navegador es un error común en Next.js App Router — requiere revisión de código cuidadosa.
*Archivos:* `src/lib/supabase/client.ts` (nuevo), `src/lib/supabase/server.ts` (nuevo).

**INFRA-004 — Configurar PostHog**
*Objetivo:* tener instrumentación de analytics lista antes de que exista tráfico real.
*Descripción:* crear proyecto PostHog, instalar SDK, configurar variables de entorno, según ADR-011.
*Dependencias:* ninguna (puede hacerse en paralelo a todo lo demás).
*Prioridad:* P1
*Estimación:* XS
*Criterios de aceptación:* un evento de prueba llega al dashboard de PostHog.
*Riesgos:* ninguno relevante.
*Archivos:* `package.json`, capa de inicialización nueva (a definir en AN-001).

**INFRA-005 — Confirmar configuración de Vercel**
*Objetivo:* que el pipeline de deploy existente soporte las nuevas variables de entorno sin romper el deploy actual.
*Descripción:* agregar las variables de Supabase y PostHog a los entornos de preview y producción de Vercel.
*Dependencias:* INFRA-001, INFRA-004.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* un deploy de preview levanta correctamente con las nuevas variables presentes.
*Riesgos:* ninguno relevante.
*Archivos:* configuración externa de Vercel (`.vercel/` ya existe en el repo).

---

## 2. Base de datos

**DB-001 — Migración inicial de esquema**
*Objetivo:* crear las tablas de datos de usuario definidas en la arquitectura.
*Descripción:* crear `Preferencias`, `LeccionCompletada`, `UnidadCompletada`, `SesionDePractica`, `CancionCompletada` (Supabase Auth ya provee la tabla de usuarios). Cada evento de práctica incluye timestamp UTC + zona horaria vigente, según ADR-005.
*Dependencias:* INFRA-001.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* las tablas existen en el proyecto de desarrollo, con tipos y constraints correctos; una migración reproducible aplica el mismo esquema en producción.
*Riesgos:* si el esquema de fechas/zona horaria queda mal definido acá, es el error más caro de corregir después (señalado en la auditoría de arquitectura).
*Archivos:* `supabase/migrations/0001_init.sql` (nuevo).

**DB-002 — Row Level Security**
*Objetivo:* que cada usuario solo pueda leer/escribir sus propias filas.
*Descripción:* políticas RLS sobre las 5 tablas de DB-001, comparando `auth.uid()` contra `usuario_id`.
*Dependencias:* DB-001, AUTH-001.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* un usuario autenticado (anónimo o real) no puede leer ni modificar filas de otro usuario, verificado con una consulta de prueba.
*Riesgos:* una política mal escrita puede bloquear lecturas legítimas o, peor, dejar pasar lecturas indebidas — requiere prueba explícita, no solo revisión visual.
*Archivos:* `supabase/migrations/0002_rls.sql` (nuevo).

**DB-003 — Índices de performance**
*Objetivo:* que el cálculo on-the-fly de Progreso (ADR-006) sea rápido.
*Descripción:* índice en `usuario_id` para cada una de las 5 tablas.
*Dependencias:* DB-001.
*Prioridad:* P1
*Estimación:* XS
*Criterios de aceptación:* las consultas de agregación usadas por BE-004 usan el índice (verificable con `EXPLAIN`).
*Riesgos:* bajo en el volumen de la beta; relevante recién a escala (ya señalado en la auditoría de arquitectura).
*Archivos:* mismo archivo de migración que DB-001 o uno adicional.

**DB-004 — Estrategia de migraciones versionadas**
*Objetivo:* resolver el gap detectado en la auditoría ("no hay estrategia de migraciones").
*Descripción:* adoptar el flujo estándar de Supabase CLI (`supabase migration new`, `supabase db push`), documentar el proceso para el equipo.
*Dependencias:* DB-001.
*Prioridad:* P1
*Estimación:* S
*Criterios de aceptación:* existe un documento corto (`supabase/README.md`) que explica cómo crear y aplicar una migración nueva.
*Riesgos:* sin esto, cualquier cambio de esquema futuro es manual y riesgoso.
*Archivos:* `supabase/README.md` (nuevo), `supabase/migrations/` (nuevo directorio).

---

## 3. Autenticación

**AUTH-001 — Habilitar autenticación anónima**
*Objetivo:* implementar ADR-004.
*Descripción:* activar el proveedor de autenticación anónima en la configuración de Supabase Auth.
*Dependencias:* INFRA-001.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* se puede crear una sesión anónima desde el SDK y obtener un `user.id` válido.
*Riesgos:* ninguno relevante.
*Archivos:* configuración externa de Supabase.

**AUTH-002 — Creación de sesión anónima en el primer contacto**
*Objetivo:* que exista una fila de usuario real antes de la primera lección, sin pedir ningún dato.
*Descripción:* al iniciar el flujo de Onboarding (o al primer render de Home sin sesión), crear la sesión anónima del lado del servidor.
*Dependencias:* AUTH-001, INFRA-003.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* un usuario nuevo que nunca vio la app antes ya tiene un `usuario_id` válido al llegar a la primera Lección.
*Riesgos:* si esto falla silenciosamente, todo el progreso posterior no tiene dónde guardarse — es la pieza más crítica de todo el backlog.
*Archivos:* `src/lib/supabase/server.ts`, lógica dentro de `src/app/[locale]/layout.tsx` o el punto de entrada de Onboarding (a crear en FE-011).

**AUTH-003 — Flujo de vinculación de email (upgrade in-place)**
*Objetivo:* implementar la segunda mitad de ADR-004.
*Descripción:* tras completar la primera canción, ofrecer vincular un email a la sesión anónima existente (`supabase.auth.updateUser`), sin crear una fila nueva.
*Dependencias:* AUTH-002, FE-006 (Canción), FE-012 (celebración).
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* al vincular email, todo el progreso previo (XP, racha, lecciones completadas) sigue intacto bajo el mismo `usuario_id`.
*Riesgos:* si se implementa como una cuenta nueva en vez de una actualización de la misma fila, se pierde todo el progreso previo — exactamente el riesgo que ADR-004 buscaba evitar.
*Archivos:* nuevo componente de invitación (a definir junto a FE-012), `src/lib/supabase/client.ts`.

**AUTH-004 — Sesión disponible en cada request**
*Objetivo:* que el middleware de i18n y la sesión de Supabase convivan sin conflictos.
*Descripción:* asegurar que `middleware.ts` (hoy solo maneja next-intl) siga funcionando correctamente junto con el middleware de sesión de Supabase (`@supabase/ssr`).
*Dependencias:* INFRA-003.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* la sesión de Supabase está disponible en Server Components de cualquier ruta `[locale]/...`, sin romper el enrutamiento de idioma existente.
*Riesgos:* dos middlewares que no se componen bien es una fuente común de bugs sutiles de routing.
*Archivos:* `middleware.ts`.

---

## 4. Modelo de datos (contenido)

**MODEL-001 — Tipo y datos de Unidad**
*Objetivo:* representar el nivel "macro" del mapa de Aprender.
*Descripción:* definir `Unidad` (nombre narrativo, orden, lista de lecciones) y crear las primeras unidades reales: "Fundamentos" y "Tus primeras notas" (Sol, La, Si + canción de cierre), según ADR-007 y la reconciliación pendiente del sistema de aprendizaje del PDD.
*Dependencias:* MODEL-004.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* `content/units-data.ts` exporta unidades tipadas, consumibles por Aprender y Mi práctica de hoy.
*Riesgos:* esta es la reconciliación formal de la contradicción detectada en la auditoría (PDD v1 trataba "primeras notas" y "primera canción" como etapas separadas) — debe documentarse como nota en el propio archivo, no solo en código.
*Archivos:* `src/content/units-data.ts` (nuevo).

**MODEL-002 — Tipo y datos de Canción**
*Objetivo:* que exista contenido real de canción para el primer loop del producto.
*Descripción:* definir `Cancion` (título, dificultad, notas requisito, referencia de audio, traducciones x3) y crear la primera canción real usando solo Sol-La-Si.
*Dependencias:* ninguna técnica — puede avanzar en paralelo a Sprint 1/2 (requiere trabajo de contenido/audio, ver AUDIO-001).
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* `content/songs-data.ts` exporta al menos una canción completa y jugable.
*Riesgos:* si el contenido de la canción no está listo a tiempo, bloquea FE-006 y AUTH-003 — es el riesgo de contenido más crítico del MVP.
*Archivos:* `src/content/songs-data.ts` (nuevo).

**MODEL-003 — Reubicar contenido existente**
*Objetivo:* aplicar ADR-007 de forma consistente también al contenido ya existente.
*Descripción:* mover `notes-data.ts`, `scales-data.ts`, `chords-data.ts` de `lib/` a `content/`, actualizando imports.
*Dependencias:* ninguna.
*Prioridad:* P1
*Estimación:* S
*Criterios de aceptación:* build/typecheck/lint siguen pasando después del movimiento; cero cambio de comportamiento.
*Riesgos:* movimiento mecánico, bajo riesgo si se hace con una herramienta de refactor y no a mano.
*Archivos:* `src/lib/notes-data.ts` → `src/content/notes-data.ts`, ídem escalas y acordes, más todos los archivos que los importan.

**MODEL-004 — Tipo Lección**
*Objetivo:* modelar el envoltorio pedagógico que usa tanto Aprender como Mi práctica de hoy.
*Descripción:* definir `Leccion` (referencia a Nota | Escala | Ejercicio | Canción, objetivo, tiempo estimado, nivel).
*Dependencias:* ninguna.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* el tipo compila y es usado por MODEL-001.
*Riesgos:* ninguno relevante.
*Archivos:* `src/content/lesson-types.ts` (nuevo, o dentro de `units-data.ts`).

**MODEL-005 — Documentar regla de slugs permanentes**
*Objetivo:* aplicar ADR-008 como proceso de equipo, no solo como intención.
*Descripción:* README corto en `content/` explicando que ningún slug con datos de usuario asociados puede renombrarse ni reutilizarse.
*Dependencias:* MODEL-001, MODEL-002, MODEL-003.
*Prioridad:* P1
*Estimación:* XS
*Criterios de aceptación:* el documento existe y es referenciado desde el README principal del proyecto.
*Riesgos:* sin esto, es cuestión de tiempo hasta que alguien rompa datos históricos sin saberlo.
*Archivos:* `src/content/README.md` (nuevo).

---

## 5. Backend (Server Actions y lecturas)

**BE-001 — Server Action `completarLeccion`**
*Objetivo:* registrar que un usuario completó una lección.
*Descripción:* inserta en `LeccionCompletada`; si la lección era el cierre de una unidad (la canción), inserta también en `UnidadCompletada`. Según ADR-002 (solo Server Actions en v1).
*Dependencias:* DB-001, DB-002, MODEL-004.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* llamar la acción con un `leccion_id` válido crea el registro correcto y, cuando corresponde, el de unidad; falla de forma controlada con un `leccion_id` inválido.
*Riesgos:* la reconciliación ante fallo de red (escritura optimista) sigue sin resolverse — marcado como pendiente en la arquitectura, no bloqueante para escribir esta acción pero sí para la UI que la consume.
*Archivos:* `src/lib/progress/mutations.ts` (nuevo).

**BE-002 — Server Action `registrarSesion`**
*Objetivo:* persistir una sesión completa de "Mi práctica de hoy".
*Descripción:* inserta en `SesionDePractica` con duración real y lista de lecciones tocadas.
*Dependencias:* DB-001, BE-001.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* al terminar una sesión, existe exactamente un registro con los datos correctos.
*Riesgos:* ninguno mayor más allá del ya señalado en BE-001.
*Archivos:* `src/lib/progress/mutations.ts`.

**BE-003 — Server Action `actualizarPreferencias`**
*Objetivo:* persistir meta diaria, tema, sonido de metrónomo preferido.
*Descripción:* upsert sobre `Preferencias`.
*Dependencias:* DB-001.
*Prioridad:* P1
*Estimación:* XS
*Criterios de aceptación:* actualizar una preferencia se refleja en la siguiente lectura.
*Riesgos:* ninguno relevante.
*Archivos:* `src/lib/progress/mutations.ts`.

**BE-004 — Lectura `obtenerProgreso`**
*Objetivo:* calcular XP/racha/minutos on-the-fly, según ADR-006.
*Descripción:* función server-side que agrega `LeccionCompletada`/`SesionDePractica`/`UnidadCompletada` por `usuario_id`, usando la lógica de racha de BE-006.
*Dependencias:* DB-001, DB-003, BE-006.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* el resultado coincide exactamente con lo esperado en al menos 5 escenarios de prueba (incluyendo cruce de medianoche en distintas zonas horarias).
*Riesgos:* si la lógica de racha tiene un error, este es el punto donde se manifiesta para el usuario — máxima prioridad de testing (ver TEST-001).
*Archivos:* `src/lib/progress/queries.ts` (nuevo).

**BE-005 — Lectura `obtenerProximaLeccion`**
*Objetivo:* determinar la unidad/lección activa del mapa.
*Descripción:* cruza el contenido estático (`units-data.ts`) contra `LeccionCompletada`/`UnidadCompletada` del usuario para determinar el frente de avance.
*Dependencias:* MODEL-001, DB-001.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* devuelve la lección correcta en los cuatro estados de unidad (bloqueada/disponible/activa/completada).
*Riesgos:* la lógica de "una sola unidad activa a la vez" debe ser estrictamente determinista — cualquier ambigüedad rompe el Principio 1 del PDD directamente en el backend.
*Archivos:* `src/lib/progress/queries.ts`.

**BE-006 — Cálculo de racha con zona horaria**
*Objetivo:* implementar ADR-005 como función pura y testeable.
*Descripción:* función que, dado el historial de eventos (timestamp UTC + zona horaria por evento) y la zona horaria actual, determina si la racha continúa, se rompe o ya se contó hoy.
*Dependencias:* DB-001.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* cobertura de test explícita para: práctica cerca de medianoche local, cambio de zona horaria (viaje), y el caso normal.
*Riesgos:* el riesgo técnico más alto de todo el backlog, señalado como tal en la auditoría de arquitectura.
*Archivos:* `src/lib/progress/streak.ts` (nuevo).

**BE-007 — Lógica de "plan del día"**
*Objetivo:* alimentar Mi práctica de hoy.
*Descripción:* versión simple (no repetición espaciada real, ya marcada como pendiente): siguiente lección de la unidad activa, más relleno con la lección de repaso más antigua si sobra tiempo respecto a la meta diaria.
*Dependencias:* BE-005, BE-003 (meta diaria).
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* el plan generado nunca excede significativamente la meta diaria configurada ni queda vacío si hay contenido disponible.
*Riesgos:* la calidad del algoritmo de repaso es deliberadamente básica en v1 — señalado como mejora futura, no defecto.
*Archivos:* `src/lib/progress/queries.ts`.

---

## 6. Frontend (rutas y pantallas)

**FE-001 — Home (Visitante + Recurrente)**
*Objetivo:* reemplazar la Home actual por la aprobada.
*Descripción:* implementar los dos estados (hero con demo de una sola nota para visitante; resumen + CTA único para recurrente) según el wireframe congelado, incluyendo los 4 estados adicionales (vacío eliminado por diseño, cargando, error, completado hoy).
*Dependencias:* AUTH-002, BE-004, BE-005, UI-002, UI-003, UI-004.
*Prioridad:* P0
*Estimación:* L
*Criterios de aceptación:* ambos estados renderizan correctamente; el CTA de recurrente lleva a Mi práctica de hoy; ningún estado muestra el "vacío" pre-primera-lección (por diseño, ver ADR-004/flujo aprobado).
*Riesgos:* es la pantalla más visible del producto — cualquier regresión acá es máxima severidad.
*Archivos:* `src/app/[locale]/page.tsx`, `src/components/hero-section.tsx` (reescritura mayor).

**FE-002 — Aprender (mapa del camino)**
*Objetivo:* implementar el mapa aprobado, con unidades como nodo principal.
*Descripción:* ruta nueva, consumiendo `obtenerProximaLeccion` y el contenido de `units-data.ts`, con el componente UI-001 (nodo de unidad con acordeón).
*Dependencias:* BE-005, MODEL-001, UI-001, UI-002.
*Prioridad:* P0
*Estimación:* L
*Criterios de aceptación:* los 6 estados definidos (bloqueada, disponible, activa, completada, canción desbloqueada, contenido completado) se pueden verificar manualmente con datos de prueba.
*Riesgos:* la pantalla más importante del producto según el PDD — requiere revisión visual cuidadosa, no solo funcional.
*Archivos:* `src/app/[locale]/aprender/page.tsx` (nuevo).

**FE-003 — Mi práctica de hoy**
*Objetivo:* implementar la pantalla aprobada.
*Descripción:* consume BE-007, encadena lecciones automáticamente, dispara BE-001/BE-002 al completar cada ítem.
*Dependencias:* BE-007, BE-001, BE-002.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* completar todos los ítems del día dispara la celebración correspondiente y vuelve a Home con el estado actualizado.
*Riesgos:* depende de que FE-012 (celebraciones) exista; sin eso, el final del flujo queda incompleto.
*Archivos:* `src/app/[locale]/aprender/practica/page.tsx` (nuevo, nombre de ruta a confirmar).

**FE-004 — Diseñar wireframe de Lección**
*Objetivo:* resolver el gap de diseño detectado en la auditoría antes de poder implementarla.
*Descripción:* diseño de baja fidelidad de la pantalla que envuelve Nota/Escala/Ejercicio/Canción con objetivo/tiempo/nivel y el botón "Listo, la toqué" — es trabajo de diseño, no de código.
*Dependencias:* ninguna técnica.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* wireframe aprobado, siguiendo el mismo formato usado para Home/Aprender/Mi práctica de hoy.
*Riesgos:* bloquea FE-005 y, por lo tanto, bloquea que el producto sea jugable de punta a punta.
*Archivos:* ninguno (documento de diseño).

**FE-005 — Implementar Lección**
*Objetivo:* construir la pantalla una vez exista su diseño.
*Descripción:* wrapper que reutiliza el contenido ya existente de Nota/Escala sin duplicar su diseño interno.
*Dependencias:* FE-004, MODEL-004.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* al completar una lección desde acá, se dispara BE-001 y la navegación encadena a la siguiente según Mi práctica de hoy.
*Riesgos:* ninguno mayor si FE-004 quedó bien resuelto.
*Archivos:* `src/app/[locale]/aprender/[leccion]/page.tsx` (nuevo).

**FE-006 — Diseñar e implementar Canción**
*Objetivo:* construir el reproductor de canción.
*Descripción:* pantalla de detalle/reproductor, requiere diseño previo (no existe wireframe todavía) y luego implementación reutilizando el patrón de `scale-player.tsx`.
*Dependencias:* MODEL-002, AUDIO-001, AUDIO-002.
*Prioridad:* P0
*Estimación:* L
*Criterios de aceptación:* se puede reproducir la primera canción completa junto a su pista, y completarla dispara BE-001 + la celebración de "primera canción".
*Riesgos:* depende de contenido de audio real (ver AUDIO-001) — es el riesgo de contenido más crítico del MVP.
*Archivos:* `src/app/[locale]/canciones/page.tsx`, `src/app/[locale]/canciones/[slug]/page.tsx` (nuevos).

**FE-007 — Reconciliar Nota/Escala con el wrapper de Lección**
*Objetivo:* que el contenido ya existente se pueda mostrar tanto desde Explorar como desde una Lección, sin duplicar diseño.
*Descripción:* extraer el contenido interno de `notas/[slug]/page.tsx` y `escalas/[slug]/page.tsx` a una forma reutilizable que FE-005 pueda envolver.
*Dependencias:* FE-005.
*Prioridad:* P1
*Estimación:* M
*Criterios de aceptación:* la ficha de nota se ve idéntica entrando desde Explorar o desde una Lección, con solo el marco exterior distinto.
*Riesgos:* riesgo de romper las páginas existentes que hoy funcionan bien — requiere verificación visual estricta (Regla #1 de todo el proyecto sigue vigente).
*Archivos:* `src/app/[locale]/notas/[slug]/page.tsx`, `src/app/[locale]/escalas/[slug]/page.tsx`.

**FE-008 — Diseñar e implementar hub de Herramientas**
*Objetivo:* aplicar la arquitectura escalable ya definida (categorías: afinación/ritmo/grabación).
*Descripción:* requiere wireframe (no existe todavía), luego reorganizar `/afinador` y `/metronomo` bajo la nueva navegación, sin cambiar su contenido interno.
*Dependencias:* ninguna técnica fuerte — puede avanzar en paralelo a Sprint 3/4.
*Prioridad:* P1
*Estimación:* M
*Criterios de aceptación:* Afinador y Metrónomo siguen funcionando exactamente igual, ahora accesibles desde el hub.
*Riesgos:* bajo — es principalmente reorganización de navegación.
*Archivos:* `src/app/[locale]/herramientas/page.tsx` (nuevo), `src/components/site-header.tsx`.

**FE-009 — Diseñar e implementar hub de Explorar**
*Objetivo:* renombrar y reorganizar "Biblioteca" → "Explorar", según la decisión de nomenclatura ya aprobada.
*Descripción:* requiere wireframe (no existe todavía), luego pantalla índice con las 4 categorías (Notas/Escalas/Acordes/Teoría) enlazando a las páginas ya existentes.
*Dependencias:* ninguna técnica fuerte.
*Prioridad:* P1
*Estimación:* S
*Criterios de aceptación:* las 4 páginas existentes siguen funcionando sin cambios de contenido.
*Riesgos:* bajo.
*Archivos:* `src/app/[locale]/explorar/page.tsx` (nuevo).

**FE-010 — Rediseñar e implementar Progreso**
*Objetivo:* que Progreso se sienta como el "entrenador" del Diseño Emocional, no como el panel de stats actual.
*Descripción:* requiere wireframe (no existe todavía); alcance del MVP: racha + XP visual, sin medallas (diferidas a v1.1).
*Dependencias:* BE-004.
*Prioridad:* P1
*Estimación:* M
*Criterios de aceptación:* refleja racha/XP reales calculados por BE-004, sin regresión del registro de sesión manual ya existente.
*Riesgos:* bajo, pantalla ya existe hoy y solo se rediseña visualmente.
*Archivos:* `src/app/[locale]/progreso/page.tsx`, `src/components/progress-dashboard.tsx`.

**FE-011 — Diseñar e implementar Onboarding**
*Objetivo:* las 2-3 preguntas previas a la primera lección.
*Descripción:* requiere wireframe detallado (hoy solo existe como concepto en el flujo, no pantalla por pantalla).
*Dependencias:* AUTH-002.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* completar el onboarding crea la sesión anónima (AUTH-002) y navega directo a la primera lección, nunca a Home.
*Riesgos:* es el primer contacto real del producto — cualquier fricción acá contradice el principio central del manifiesto.
*Archivos:* `src/app/[locale]/onboarding/page.tsx` (nuevo).

**FE-012 — Diseñar e implementar el mecanismo de celebración**
*Objetivo:* resolver el gap detectado en la auditoría — hoy los "momentos de celebración" están descritos en prosa, no como mecanismo técnico.
*Descripción:* definir cómo se presenta (overlay/modal/inline) y construir un componente reutilizable parametrizado por tipo de logro.
*Dependencias:* ninguna técnica fuerte.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* los 6 momentos definidos en el PDD (primera nota, primera escala, primera canción, primera racha, primera semana, primera unidad) usan el mismo componente con distintos parámetros, no implementaciones ad-hoc por pantalla.
*Riesgos:* si no se resuelve antes de FE-003/FE-005/FE-006, cada pantalla lo va a improvisar por separado, rompiendo la consistencia visual.
*Archivos:* `src/components/ui/celebration.tsx` (nuevo).

**FE-013 — Navegación definitiva**
*Objetivo:* reemplazar la nav plana actual por la aprobada.
*Descripción:* Inicio, Aprender, Canciones, Herramientas, Progreso, Explorar, Más — con "Más" incluyendo Perfil.
*Dependencias:* FE-008, FE-009 (para que los destinos existan).
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* la navegación mobile y desktop refleja el orden aprobado; ningún link roto.
*Riesgos:* bajo.
*Archivos:* `src/components/site-header.tsx`.

**FE-014 — Perfil mínimo**
*Objetivo:* preferencias básicas, sin historial elaborado de logros (diferido).
*Descripción:* idioma, tema, meta diaria — consume BE-003.
*Dependencias:* BE-003.
*Prioridad:* P1
*Estimación:* S
*Criterios de aceptación:* cambiar una preferencia persiste y se refleja en la siguiente sesión.
*Riesgos:* bajo.
*Archivos:* `src/app/[locale]/perfil/page.tsx` (nuevo).

---

## 7. Componentes UI

**UI-001 — Nodo de Unidad**
*Objetivo:* el componente visual central de Aprender.
*Descripción:* 4 estados (bloqueada/disponible/activa/completada), acordeón de lecciones internas, separador visual + forma distinta para el nodo de canción de cierre.
*Dependencias:* ninguna técnica fuerte.
*Prioridad:* P0
*Estimación:* L
*Criterios de aceptación:* los 4 estados de unidad más el estado especial de canción se ven correctamente con datos de prueba.
*Riesgos:* es el componente más complejo visualmente de todo el MVP.
*Archivos:* `src/components/unit-node.tsx` (nuevo).

**UI-002 — Barra de progreso proporcional**
*Objetivo:* reemplazar el patrón de puntos por unidad (descartado por no escalar).
*Descripción:* barra delgada con relleno proporcional + etiqueta de texto "X de Y unidades".
*Dependencias:* ninguna.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* se ve igual de bien con 3 unidades que con 30 (verificar con datos simulados).
*Riesgos:* bajo.
*Archivos:* `src/components/progress-bar.tsx` (nuevo).

**UI-003 — Ilustración de saxofón interactiva**
*Objetivo:* el elemento visual que resuelve la identidad de marca en el hero.
*Descripción:* SVG de línea fina (mismo lenguaje que `fingering-diagram.tsx`), con una llave iluminable; reutilizado en Home (demo) y como silueta de fondo en Home recurrente.
*Dependencias:* ninguna.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* la misma ilustración funciona tanto interactiva (Home visitante) como decorativa de fondo (Home recurrente), sin duplicar el asset.
*Riesgos:* riesgo de diseño más que técnico — requiere buen trabajo de ilustración SVG.
*Archivos:* `src/components/sax-illustration.tsx` (nuevo).

**UI-004 — Resumen "Hoy: [objetivo] · [minutos]"**
*Objetivo:* el componente de resumen de Home recurrente.
*Descripción:* nombra el objetivo concreto del primer ítem del plan del día, con "+N pasos más" si corresponde.
*Dependencias:* BE-007.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* el formato no se rompe con 1 ítem ni con 6.
*Riesgos:* bajo.
*Archivos:* `src/components/today-summary.tsx` (nuevo).

**UI-005 — Componente de celebración**
*Objetivo:* la implementación concreta de FE-012.
*Descripción:* parametrizado por tipo de logro, con las duraciones y animaciones ya definidas en el PDD (Diseño Emocional).
*Dependencias:* FE-012 (diseño técnico del mecanismo).
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* los 6 tipos de celebración usan el mismo componente base.
*Riesgos:* mismo riesgo que FE-012.
*Archivos:* `src/components/ui/celebration.tsx`.

**UI-006 — Reproductor de Canción**
*Objetivo:* extender el patrón ya probado de reproducción.
*Descripción:* pista de acompañamiento + control de velocidad, sobre la base de `scale-player.tsx` y `audio-engine.ts`.
*Dependencias:* AUDIO-002.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* reproduce la primera canción completa sin cortes ni desincronización audible.
*Riesgos:* depende de que el contenido de audio esté bien producido (AUDIO-001).
*Archivos:* `src/components/song-player.tsx` (nuevo).

---

## 8. Audio

**AUDIO-001 — Producir la primera canción real**
*Objetivo:* contenido real, no simulado, para el primer loop del producto.
*Descripción:* melodía usando solo Sol-La-Si, con pista de acompañamiento grabada o producida.
*Dependencias:* ninguna técnica — puede avanzar en paralelo desde el Sprint 1.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* archivo de audio final, de calidad consistente con el resto del catálogo existente (`public/audio/notes/`).
*Riesgos:* es contenido, no código — depende de disponibilidad de producción musical, no de velocidad de ingeniería.
*Archivos:* `public/audio/songs/` (nuevo directorio).

**AUDIO-002 — Reproducción de canción con pista**
*Objetivo:* extender el motor de audio existente para canciones completas.
*Descripción:* nueva función en `lib/scale-audio.ts` o un archivo nuevo, reutilizando `audio-engine.ts` (contexto compartido, caché de buffers ya existente).
*Dependencias:* AUDIO-001.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* reproduce la pista sin recrear el patrón ya probado de `playNoteSequence`.
*Riesgos:* bajo, es extensión de código ya sólido.
*Archivos:* `src/lib/song-audio.ts` (nuevo).

**AUDIO-003 — Validar cobertura de audio de notas**
*Objetivo:* confirmar que Sol, La, Si (las notas de la primera canción) ya tienen audio real.
*Descripción:* verificación simple contra `public/audio/notes/`.
*Dependencias:* ninguna.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* los 3 archivos existen y reproducen correctamente.
*Riesgos:* ninguno — ya deberían existir desde la Fase 1.
*Archivos:* ninguno (verificación).

---

## 9. Internacionalización

**I18N-001 — Claves de traducción de pantallas nuevas**
*Objetivo:* que Onboarding, Aprender, Mi práctica de hoy, Canción y celebraciones tengan texto en los 3 idiomas desde el día uno.
*Descripción:* agregar los namespaces correspondientes a `messages/{es,en,pt}.json`, siguiendo el tono de voz definido en el PDD (sin lenguaje de marketing genérico).
*Dependencias:* ninguna técnica fuerte, pero debe ir en paralelo a cada pantalla nueva.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* ninguna pantalla nueva muestra texto sin traducir en ningún locale.
*Riesgos:* si se posterga, se acumula deuda de traducción difícil de rastrear.
*Archivos:* `messages/es.json`, `messages/en.json`, `messages/pt.json`.

**I18N-002 — Traducción del contenido nuevo**
*Objetivo:* que Unidades y Canciones sigan el patrón `LocalizedText` ya usado.
*Descripción:* traducir el contenido de `units-data.ts` y `songs-data.ts` a los 3 idiomas.
*Dependencias:* MODEL-001, MODEL-002.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* cada objeto de contenido nuevo tiene sus 3 traducciones completas, sin fallback silencioso a español.
*Riesgos:* bajo, mismo patrón ya usado con éxito en notas/escalas/acordes.
*Archivos:* `src/content/units-data.ts`, `src/content/songs-data.ts`.

---

## 10. Analytics

**AN-001 — Instrumentar eventos clave**
*Objetivo:* poder medir retención real en la beta.
*Descripción:* eventos: lección completada, sesión completada, racha rota, canción tocada, unidad completada.
*Dependencias:* INFRA-004, BE-001, BE-002.
*Prioridad:* P1
*Estimación:* S
*Criterios de aceptación:* los 5 eventos llegan a PostHog con los parámetros mínimos necesarios (usuario, timestamp, tipo de contenido).
*Riesgos:* bajo, pero debe implementarse antes de la beta, no después — perder los primeros datos reales no se puede recuperar.
*Archivos:* `src/lib/analytics.ts` (nuevo), llamadas desde `src/lib/progress/mutations.ts`.

**AN-002 — Dashboard mínimo de retención**
*Objetivo:* poder responder "¿la gente vuelve al día 2 y al día 7?" sin trabajo manual.
*Descripción:* configurar el insight de retención estándar de PostHog sobre los eventos de AN-001.
*Dependencias:* AN-001.
*Prioridad:* P1
*Estimación:* XS
*Criterios de aceptación:* el dashboard existe y es accesible para el equipo antes del inicio de la beta.
*Riesgos:* bajo.
*Archivos:* ninguno (configuración externa de PostHog).

---

## 11. Testing

**TEST-001 — Tests de racha con zona horaria**
*Objetivo:* cobertura real del riesgo técnico más alto del proyecto.
*Descripción:* casos de prueba explícitos para BE-006: medianoche local, cambio de zona horaria, racha normal, racha rota.
*Dependencias:* BE-006.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* los 4 casos mínimos pasan; cualquier cambio futuro a la lógica de racha rompe estos tests si introduce una regresión.
*Riesgos:* si esto se salta, es el bug con mayor probabilidad de dañar la confianza del usuario en producción.
*Archivos:* `src/lib/progress/streak.test.ts` (nuevo).

**TEST-002 — Tests de Server Actions de progreso**
*Objetivo:* verificar `completarLeccion` y `registrarSesion` contra una base de datos de prueba.
*Descripción:* tests de integración, no solo unitarios, dado que tocan Postgres real.
*Dependencias:* BE-001, BE-002.
*Prioridad:* P1
*Estimación:* M
*Criterios de aceptación:* ambas acciones producen el estado esperado en la base de datos de prueba.
*Riesgos:* medio — requiere infraestructura de test contra Supabase, no solo mocks.
*Archivos:* `src/lib/progress/mutations.test.ts` (nuevo).

**TEST-003 — Smoke test end-to-end del flujo completo**
*Objetivo:* verificar que Onboarding → primera lección → celebración → Home funciona de punta a punta antes de cada release.
*Descripción:* test manual o automatizado del camino crítico completo.
*Dependencias:* FE-011, FE-005, FE-012, FE-001.
*Prioridad:* P0
*Estimación:* M
*Criterios de aceptación:* el flujo completo se puede ejecutar sin errores de consola ni de build, en los 3 locales.
*Riesgos:* es la única forma real de saber si el MVP "funciona" como producto, no solo como conjunto de piezas.
*Archivos:* ninguno específico (proceso de verificación, posible script en `package.json`).

**TEST-004 — Mantener build/typecheck/lint limpios**
*Objetivo:* no perder la disciplina ya establecida en la Fase 1.
*Descripción:* correr `tsc --noEmit`, `npm run lint`, `npm run build` al cierre de cada sprint, no solo al final del proyecto.
*Dependencias:* ninguna, transversal a todo el backlog.
*Prioridad:* P0
*Estimación:* XS (por sprint)
*Criterios de aceptación:* cero errores en los 3 comandos al cierre de cada sprint.
*Riesgos:* bajo si se hace por sprint; alto si se acumula hasta el final.
*Archivos:* todo el repo (verificación transversal).

---

## 12. Deploy

**DEPLOY-001 — Entorno de staging**
*Objetivo:* probar cambios contra Supabase de desarrollo antes de tocar producción.
*Descripción:* configurar un entorno de preview de Vercel conectado al proyecto Supabase de desarrollo.
*Dependencias:* INFRA-001, INFRA-005.
*Prioridad:* P0
*Estimación:* XS
*Criterios de aceptación:* un deploy de preview usa las credenciales de desarrollo, nunca las de producción.
*Riesgos:* mezclar credenciales de dev/prod por error es un riesgo real y common — requiere verificación explícita.
*Archivos:* configuración externa de Vercel.

**DEPLOY-002 — Pipeline de CI**
*Objetivo:* resolver el gap detectado en la auditoría (sin estrategia de CI para el nuevo esquema/código).
*Descripción:* pipeline que corre TEST-004 (build/typecheck/lint) en cada PR antes de poder mergear.
*Dependencias:* ninguna técnica fuerte.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* un PR con un error de tipos no se puede mergear sin revisión manual explícita.
*Riesgos:* bajo, es configuración estándar.
*Archivos:* `.github/workflows/ci.yml` (nuevo, si se usa GitHub Actions).

**DEPLOY-003 — Deploy de producción**
*Objetivo:* lanzar el MVP a la beta cerrada.
*Descripción:* deploy final con el proyecto Supabase de producción, variables de entorno confirmadas, PostHog en modo producción.
*Dependencias:* todo el backlog anterior de prioridad P0.
*Prioridad:* P0
*Estimación:* S
*Criterios de aceptación:* el smoke test de TEST-003 pasa en producción antes de invitar al primer usuario de la beta.
*Riesgos:* ninguno nuevo, es la validación final de todo lo anterior.
*Archivos:* configuración externa de Vercel/Supabase.

---

## Sprints

Cada sprint termina con una aplicación ejecutable y probable — nunca con trabajo a medio hacer.

### Sprint 1 — Fundaciones de persistencia
La app se ve y se comporta exactamente igual que hoy (Fase 1); por debajo, ya existe identidad anónima y cálculo de racha correcto, verificado con tests.
Tareas: INFRA-001 a 005, DB-001 a 004, AUTH-001, AUTH-002, AUTH-004, BE-004, BE-006, MODEL-003, TEST-001, TEST-004, DEPLOY-001, DEPLOY-002.
*En paralelo:* MODEL-002 (contenido de la canción) y AUDIO-001 (producción de audio) pueden empezar ya, sin depender de nada de este sprint.

### Sprint 2 — Progreso real + Home nueva
El progreso deja de vivir en `localStorage`; la nueva Home consume datos reales de Supabase.
Tareas: BE-001, BE-002, BE-003, BE-005, BE-007, FE-001, FE-013, UI-002, UI-003, UI-004, MODEL-001, MODEL-004, MODEL-005, I18N-001 (parcial), TEST-002.

### Sprint 3 — Aprender + Mi práctica de hoy + Lección mínima
Se puede navegar Home → Aprender → Mi práctica de hoy → Lección de punta a punta con datos reales, aunque Lección todavía no esté visualmente pulida.
Tareas: FE-002, FE-003, FE-004, FE-005, UI-001, TEST-003 (parcial).

### Sprint 4 — Primera canción + celebraciones
Se cierra el primer loop emocional completo: nota → escala → canción → celebración → unidad completada → invitación a vincular cuenta.
Tareas: AUDIO-002, AUDIO-003, MODEL-002 (si no se completó antes), FE-006, FE-012, UI-005, UI-006, AUTH-003, I18N-002.

### Sprint 5 — Resto de la navegación
El MVP queda funcionalmente completo.
Tareas: FE-007, FE-008, FE-009, FE-010, FE-011, FE-014.

### Sprint 6 — Analytics, testing final, beta
Listo para invitar a la beta cerrada.
Tareas: AN-001, AN-002, TEST-003 (completo), TEST-004, DEPLOY-003.

---

## Camino crítico

INFRA → DB → AUTH (identidad anónima) → BE (progreso/racha) → FE-001 (Home) → FE-002/FE-003 (Aprender/Mi práctica) → FE-004/FE-005 (Lección) → MODEL-002/AUDIO-001 (contenido de canción) → FE-006 (Canción) → FE-012 (celebración) → AUTH-003 (vincular cuenta).

Este es el camino que determina cuándo existe un producto jugable de punta a punta. Todo lo del Sprint 5 (Herramientas, Explorar, Progreso, Perfil, Onboarding) es necesario para el MVP pero no bloquea la existencia del loop central.

## Riesgos principales

1. **Racha con zona horaria mal calculada** — máxima prioridad de testing (TEST-001), es el riesgo técnico más alto detectado en toda la auditoría de arquitectura.
2. **Fallo silencioso de escritura optimista** — sigue sin una estrategia de reconciliación definida; debe resolverse antes de que FE-001/FE-003 lleguen a producción, no después.
3. **Contenido real de la primera canción no listo a tiempo** — bloquea Sprint 4 completo; es trabajo de producción musical, no de ingeniería, y debe empezar en paralelo desde el Sprint 1.
4. **Diseño pendiente de 6 pantallas** (Lección, Canción, Herramientas, Explorar, Progreso, Onboarding, mecanismo de celebración) — cada una está marcada explícitamente en su tarea de Frontend; si el diseño no se resuelve a tiempo, retrasa el sprint correspondiente completo.

## Qué puede ejecutarse en paralelo

- MODEL-002 (contenido de canción) y AUDIO-001 (producción de audio) desde el Sprint 1, sin depender de nada técnico.
- FE-008 (Herramientas) y FE-009 (Explorar) pueden avanzar en paralelo a Sprint 3/4 si hay más de una persona desarrollando, porque no dependen de Aprender ni de Lección.
- INFRA-004 (PostHog) y AN-001/AN-002 pueden prepararse desde el inicio sin esperar al resto del backend.

## Qué bloquea a qué

- AUTH-002 bloquea FE-001 (Home no puede mostrar progreso real sin identidad anónima funcionando).
- BE-004 y BE-006 bloquean FE-001 (no hay racha que mostrar sin el cálculo correcto).
- FE-004 (diseño de Lección) bloquea FE-005, y por lo tanto bloquea que el producto sea jugable de punta a punta — es el bloqueante de diseño más urgente de todo el backlog.
- MODEL-002 + AUDIO-001 bloquean FE-006 y, en cadena, AUTH-003.
- FE-012 (mecanismo de celebración) bloquea el cierre real de FE-003 y FE-006.

## Estimación total del MVP

Sumando las estimaciones relativas: predominan tareas M y L en Frontend/Backend (las pantallas core y la lógica de progreso), con un volumen considerable de XS/S en Infraestructura, Base de datos e Internacionalización. El camino crítico (los 6 sprints descritos) es el factor que determina el tiempo real, no la suma aritmética de tareas — varias tareas P1 del Sprint 5 pueden correr en paralelo al camino crítico si el equipo tiene más de una persona. No doy una cifra de días/semanas porque no tengo datos reales de velocidad de este equipo específico; la estimación relativa (XS-XL) por tarea es la que debe calibrarse contra la velocidad real observada en el Sprint 1.
