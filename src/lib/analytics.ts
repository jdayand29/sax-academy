"use client";

import posthog from "posthog-js";

let initialized = false;

/**
 * Inicializa PostHog una sola vez (ADR-011). Sin NEXT_PUBLIC_POSTHOG_KEY
 * (todavía no existe el proyecto real) no hace nada — evita que la app
 * falle en desarrollo antes de que la cuenta esté creada.
 */
export function initPostHog() {
  if (initialized || typeof window === "undefined") return;
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    capture_pageview: false,
  });
  initialized = true;
}

/**
 * Los únicos eventos que instrumentamos para la beta — alcanzan para ver
 * el embudo completo (abrir → onboarding → primera lección → sonido →
 * completar → practicar de nuevo) sin sobre-instrumentar. Un tipo unión
 * en vez de string libre: un typo en el nombre de un evento es un error
 * de compilación, no un evento silenciosamente perdido.
 */
export type AnalyticsEvent =
  | "home_opened"
  | "onboarding_started"
  | "onboarding_completed"
  | "lesson_started"
  | "lesson_completed"
  | "lesson_audio_played"
  | "practice_started"
  | "practice_completed"
  | "song_opened"
  | "tuner_opened"
  | "metronome_opened";

/** No-op seguro si PostHog no está inicializado (sin key configurada, o
 * todavía no corrió initPostHog en este render de cliente). */
export function track(event: AnalyticsEvent, properties?: Record<string, string | number | boolean>) {
  if (!initialized || typeof window === "undefined") return;
  posthog.capture(event, properties);
}
