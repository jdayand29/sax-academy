"use client";

import { useEffect } from "react";
import { initPostHog } from "@/lib/analytics";

/** Monta una sola vez en el layout raíz — inicializa PostHog si hay una
 * key configurada (no-op en desarrollo/preview sin cuenta real todavía). */
export function AnalyticsInit() {
  useEffect(() => {
    initPostHog();
  }, []);
  return null;
}
