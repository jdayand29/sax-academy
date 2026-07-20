"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/lib/motion";

/**
 * Marco visual compartido por los tres tipos de lección (nota, escala,
 * canción): mismo borde, mismo panel, mismo brillo ambiente que se
 * intensifica al reproducir audio. Antes solo la lección de nota tenía
 * esta "puesta en escena" y las otras dos eran tarjetas sueltas — ese
 * salto de calidad entre hermanas es lo que este shell existe para cerrar.
 */
export function LessonStageShell({
  activo = false,
  children,
}: {
  /** true mientras suena el audio de la lección — intensifica el glow. */
  activo?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-panel border border-border bg-surface">
      <AmbientGlow activo={activo} />
      <div className="relative">{children}</div>
    </div>
  );
}

function AmbientGlow({ activo }: { activo: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-500/15 blur-[110px]"
      animate={{ opacity: activo ? 0.9 : 0.4, scale: activo ? 1.08 : 1 }}
      transition={{ duration: 0.6, ease: EASE_PREMIUM }}
    />
  );
}
