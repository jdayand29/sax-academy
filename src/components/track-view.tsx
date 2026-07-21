"use client";

import { useEffect, useRef } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/**
 * Dispara un evento de analítica una sola vez al montar — para las
 * páginas/componentes de servidor donde no hay un lugar natural para
 * llamar a track() directamente (p. ej. "se abrió la página de canción").
 */
export function TrackView({
  event,
  properties,
}: {
  event: AnalyticsEvent;
  properties?: Record<string, string | number | boolean>;
}) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    track(event, properties);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
