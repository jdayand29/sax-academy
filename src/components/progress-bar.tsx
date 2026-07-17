"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM } from "@/lib/motion";

/**
 * Barra proporcional — reemplaza el patrón de "un punto por unidad" que no
 * escala pasadas ~12-15 unidades (hallazgo de la revisión crítica de Home).
 * El ancho siempre representa el porcentaje real, sin importar cuántas
 * unidades existan.
 */
export function ProgressBar({
  completadas,
  total,
  label,
}: {
  completadas: number;
  total: number;
  label: string;
}) {
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

  return (
    <div className="w-full max-w-xs">
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
        <motion.div
          className="h-full rounded-full bg-brass-500"
          initial={{ width: 0 }}
          animate={{ width: `${porcentaje}%` }}
          transition={{ duration: 0.6, ease: EASE_PREMIUM }}
        />
      </div>
      <p className="mt-2 text-center text-xs text-muted">{label}</p>
    </div>
  );
}
