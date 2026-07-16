# Sax Academy — Architecture Decision Records (v1)

Este documento contiene únicamente decisiones congeladas para el MVP v1. No incluye alternativas descartadas ni brainstorming — eso vivió en la conversación de arquitectura y auditoría que precedió a este documento, no acá. Ninguna decisión de este documento debe volver a discutirse durante la implementación sin una razón real (deuda técnica detectada, no preferencia).

---

## ADR-001 — Framework de aplicación

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** el proyecto ya está construido sobre Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, con Server Components por defecto y Client Components donde hay interactividad real (audio, micrófono, formularios, animación).

**Decisión:** se mantiene Next.js App Router como única arquitectura de frontend. No se migra ni se introduce un framework adicional.

**Consecuencias:** toda pantalla nueva sigue el patrón ya establecido: Server Component por defecto, Client Component solo donde el estado o la interactividad lo exigen.

---

## ADR-002 — Patrón de backend para v1

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** se había considerado combinar Route Handlers (API REST) con Server Actions, anticipando un cliente nativo futuro no confirmado en ningún roadmap. La auditoría identificó esto como sobreingeniería especulativa.

**Decisión:** todas las mutaciones de v1 (completar lección, registrar sesión, actualizar preferencias) usan exclusivamente Server Actions de Next.js. No se construye una API REST versionada hasta que exista un cliente real que la necesite.

**Consecuencias:** menor superficie de código a mantener. Si en el futuro se necesita un cliente externo, se introduce una capa de Route Handlers en ese momento, sin tocar el modelo de datos.

---

## ADR-003 — Base de datos y plataforma

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** el modelo de datos de usuario es relacional (progreso, sesiones, racha, XP), con necesidad real de agregaciones. Se evaluaron Firebase, Postgres autogestionado, Clerk y Auth.js.

**Decisión:** Supabase como plataforma de base de datos y autenticación, sobre Postgres estándar.

**Consecuencias:** Auth y base de datos resueltos con una sola pieza de infraestructura; Row Level Security nativo para autorización por usuario. Migrar a Postgres autogestionado en el futuro es posible sin cambiar el modelo de datos, aunque Auth/RLS/Storage específicos de Supabase no son trivialmente portables — se acepta ese acoplamiento parcial como costo conocido.

---

## ADR-004 — Modelo de identidad: autenticación anónima con upgrade in-place

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** el flujo de UX aprobado juega la primera lección antes de que exista cualquier cuenta, para no introducir fricción antes de la primera nota. Esto entraba en conflicto con un modelo de datos que asumía un `Usuario` ya creado desde el inicio.

**Decisión:** se usa autenticación anónima de Supabase desde el primer toque de Onboarding. Se crea una fila real de `Usuario` (`is_anonymous = true`) antes de la primera lección, sin pedir email ni contraseña. Todo el progreso se adjunta a esa fila desde el minuto uno. Al alcanzar un logro significativo (recomendado: completar la primera canción), se invita a vincular un email, actualizando esa misma fila in-place — sin migración ni fusión de datos.

**Consecuencias:** cero fricción antes de la primera nota; cero riesgo de bugs de sincronización entre un modelo "invitado" y uno "registrado", porque son la misma fila. Costo aceptado: quien nunca vincula email y borra sus datos locales pierde su progreso; las métricas de usuario deben excluir explícitamente las cuentas anónimas no vinculadas.

---

## ADR-005 — Cálculo de racha con zona horaria explícita

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** calcular "¿practicó hoy?" comparando fechas UTC crudas produce rachas que se rompen o duplican incorrectamente cerca de la medianoche local del usuario — el bug más común de esta categoría de producto.

**Decisión:** se guarda la zona horaria IANA del usuario, detectada automáticamente del dispositivo (sin preguntarle nada) y actualizada en cada sesión. Cada evento de práctica se guarda con timestamp UTC más la zona horaria vigente en ese momento. El "día lógico" para la racha se calcula siempre convirtiendo ese UTC a la zona horaria guardada, nunca comparando fechas UTC directamente.

**Consecuencias:** elimina de raíz el bug de racha más común de este tipo de app. Costo aceptado: una columna adicional por evento, y una ventana de imprecisión menor si el usuario cruza zonas horarias en pleno día de práctica (edge case aceptado, no resuelto en v1).

---

## ADR-006 — Progreso calculado on-the-fly, no agregado

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** se había considerado mantener una tabla `Progreso` agregada (XP, racha, minutos), actualizada en cada mutación por velocidad de lectura. La auditoría identificó riesgo real de deriva de consistencia entre ese agregado y las tablas de detalle.

**Decisión:** `Progreso` se calcula on-the-fly mediante consultas agregadas sobre `LeccionCompletada`, `SesionDePractica` y `UnidadCompletada`, indexadas por `usuario_id`. No existe una tabla de agregado mantenida manualmente.

**Consecuencias:** elimina por completo el riesgo de datos de progreso desincronizados. Si el volumen de usuarios en el futuro hace costosa esta consulta, se introduce una vista materializada o un agregado con garantías transaccionales reales — sin cambiar el modelo de datos de origen.

---

## ADR-007 — Contenido curado vive en código, no en base de datos

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** Notas, Escalas, Acordes, Canciones y Unidades son contenido editorial curado por el equipo de producto, no generado por usuarios.

**Decisión:** todo el contenido curado se define como datos estáticos en el código de la aplicación. Las tablas de usuario referencian este contenido por slug de texto, no por foreign key de base de datos.

**Consecuencias:** cero CRUD de contenido en v1, backend más simple. Costo aceptado: cada cambio de contenido requiere un deploy de código; esta decisión se revisará si el catálogo crece lo suficiente para justificar un CMS.

---

## ADR-008 — Slugs de contenido como identificadores permanentes

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** al no existir foreign keys hacia el contenido, el slug es el único vínculo entre datos de usuario y contenido curado.

**Decisión:** una vez que un slug de contenido tiene datos de usuario reales apuntándolo, ese slug nunca se renombra ni se reutiliza para otro contenido distinto. Cambios de nombre visible no implican cambio de slug.

**Consecuencias:** protege la integridad de datos históricos de usuario sin necesidad de foreign keys reales. Es una regla de disciplina de equipo, no solo una restricción técnica.

---

## ADR-009 — Contenido internacionalizado embebido por objeto

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** next-intl gestiona la interfaz; el contenido de dominio ya trae sus traducciones embebidas en el propio objeto de datos (patrón `LocalizedText` ya usado en Notas/Escalas/Acordes).

**Decisión:** todo contenido nuevo (Canciones, Unidades) sigue el mismo patrón: cada objeto incluye sus traducciones en es/en/pt directamente.

**Consecuencias:** agregar un cuarto idioma en el futuro requiere tocar todos los objetos de contenido existentes. Se acepta como costo conocido, no bloqueante para v1.

---

## ADR-010 — Almacenamiento y audio

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** todo el audio de v1 es contenido curado, no generado por usuarios.

**Decisión:** los assets de audio se sirven como archivos estáticos versionados en el proyecto/CDN. No se habilita almacenamiento dinámico de archivos en v1. El motor de audio se mantiene 100% del lado del cliente (Web Audio API), sin cambios.

**Consecuencias:** cero complejidad de storage en v1. Se revisará cuando se construya una herramienta de grabación (fuera de alcance de v1), que sí requeriría almacenamiento de audio generado por el usuario.

---

## ADR-011 — Analytics

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** se necesita instrumentar retención día 2/día 7 con eventos de producto reales (lección completada, racha rota, canción tocada), no solo pageviews.

**Decisión:** PostHog como herramienta de analytics de producto.

**Consecuencias:** decisión de bajo riesgo y reversible; no condiciona el modelo de datos ni la arquitectura de backend.

---

## ADR-012 — Deploy

**Estado:** Approved
**Fecha:** 2026-07-16

**Contexto:** el proyecto ya está desplegado en Vercel, con integración nativa de Next.js.

**Decisión:** se mantiene Vercel como plataforma de despliegue para v1.

**Consecuencias:** cero fricción de configuración adicional para Server Actions y Server Components.

---

## Arquitectura congelada para MVP v1

Ninguno de estos puntos debe volver a discutirse durante la implementación, salvo que se detecte deuda técnica real:

- [ ] Next.js App Router se mantiene tal cual está (ADR-001).
- [ ] Todas las mutaciones de v1 usan Server Actions — no se construye una API REST hasta que exista un cliente real (ADR-002).
- [ ] Supabase es la plataforma de base de datos y autenticación (ADR-003).
- [ ] El progreso existe desde antes de crear cuenta, vía autenticación anónima de Supabase con upgrade in-place (ADR-004).
- [ ] La racha se calcula con zona horaria explícita por evento, nunca comparando fechas UTC crudas (ADR-005).
- [ ] `Progreso` se calcula on-the-fly, no se mantiene como tabla agregada (ADR-006).
- [ ] Todo el contenido curado (Notas, Escalas, Acordes, Canciones, Unidades) vive en código, no en base de datos (ADR-007).
- [ ] Los slugs de contenido son identificadores permanentes una vez que tienen datos de usuario asociados (ADR-008).
- [ ] El contenido internacionalizado va embebido por objeto, siguiendo el patrón ya existente (ADR-009).
- [ ] El audio es 100% estático y del lado del cliente; no hay storage dinámico en v1 (ADR-010).
- [ ] PostHog es la herramienta de analytics (ADR-011).
- [ ] Vercel es la plataforma de deploy (ADR-012).

**Explícitamente fuera de este documento por no estar resueltos** (no son decisiones congeladas, quedan como trabajo pendiente para el backlog técnico, no para volver a debatir arquitectura): estrategia de reconciliación ante fallo de escrituras optimistas, estrategia de migraciones de esquema versionadas, y método exacto de autenticación no-anónima (magic link vs. contraseña vs. social login).
