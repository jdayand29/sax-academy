"use client";

import posthog from "posthog-js";

let initialized = false;

/**
 * Inicializa PostHog una sola vez (ADR-011). Sin NEXT_PUBLIC_POSTHOG_KEY
 * (todavía no existe el proyecto real) no hace nada — evita que la app
 * falle en desarrollo antes de que la cuenta esté creada. Se invoca desde
 * AN-001 cuando se instrumenten los eventos reales.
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
