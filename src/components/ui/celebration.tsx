"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Flame, Music4, Sparkles, Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";

export type CelebrationType = "nota" | "escala" | "cancion" | "unidad" | "racha" | "semana";

interface CelebrationProps {
  type: CelebrationType;
  message: string;
  onDismiss: () => void;
}

/**
 * Duración de auto-cierre por tipo (docs/product-design-v1.md, capítulo de
 * Diseño Emocional). Solo "cancion" espera a que el usuario decida cuándo
 * seguir — es el momento de mayor peso emocional, nunca se autoavanza.
 */
const AUTO_DISMISS_MS: Record<CelebrationType, number | null> = {
  nota: 1500,
  escala: 2000,
  unidad: 2200,
  racha: 1500,
  semana: 2000,
  cancion: null,
};

const ICONS: Record<CelebrationType, typeof Check> = {
  nota: Check,
  escala: Sparkles,
  unidad: Trophy,
  racha: Flame,
  semana: Flame,
  cancion: Music4,
};

/**
 * Componente único de celebración parametrizado por tipo — nunca una
 * implementación ad-hoc por pantalla. La intensidad crece con el logro: los
 * momentos livianos son un toast que no bloquea nada; solo "cancion" toma
 * la pantalla completa con un fondo oscuro, y es el único que el usuario
 * cierra a propósito.
 */
export function Celebration({ type, message, onDismiss }: CelebrationProps) {
  const t = useTranslations("celebracion");
  const autoDismissMs = AUTO_DISMISS_MS[type];
  const Icon = ICONS[type];
  const esGrande = type === "cancion";
  const dialogRef = useRef<HTMLDivElement>(null);
  const continuarRef = useRef<HTMLButtonElement>(null);
  useFocusTrap(dialogRef, esGrande);

  useEffect(() => {
    if (autoDismissMs === null) return;
    const timer = setTimeout(onDismiss, autoDismissMs);
    return () => clearTimeout(timer);
  }, [autoDismissMs, onDismiss]);

  /** El único diálogo de la app que espera una acción del usuario (no se
   * autocierra) — encontrado en auditoría: no llevaba el foco hacia sí
   * mismo al abrirse, así que un usuario de teclado podía seguir tabulando
   * por elementos de fondo tapados por el overlay sin darse cuenta. */
  useEffect(() => {
    if (esGrande) continuarRef.current?.focus();
  }, [esGrande]);

  if (esGrande) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_PREMIUM }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0a0908]/80 px-6 backdrop-blur-sm"
          onClick={onDismiss}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={message}
            className="flex max-w-sm flex-col items-center gap-4 rounded-panel border border-border bg-surface p-10 text-center shadow-floating"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brass-500/10 text-accent">
              <Icon size={28} />
            </div>
            <p className="text-2xl font-semibold tracking-tight">{message}</p>
            <button
              ref={continuarRef}
              type="button"
              onClick={onDismiss}
              className="mt-2 rounded-full bg-brass-500 px-6 py-3 text-sm font-medium text-[#14120f] transition-colors hover:bg-brass-400"
            >
              {t("continuar")}
            </button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: EASE_PREMIUM }}
        className="pointer-events-none fixed inset-x-0 top-20 z-[200] flex justify-center px-6"
      >
        <div
          className={cn(
            "flex items-center gap-3 rounded-panel border border-border bg-surface px-5 py-3 shadow-elevated"
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass-500/10 text-accent">
            <Icon size={16} />
          </div>
          <p className="text-sm font-medium">{message}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
