"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { NoteData } from "@/content/notes-data";
import { cn } from "@/lib/utils";
import { DURATION, EASE_PREMIUM, staggerDelay } from "@/lib/motion";
import { CardLink } from "@/components/ui/card";

const DIFFICULTY_COLOR: Record<NoteData["difficulty"], string> = {
  principiante: "text-success",
  intermedio: "text-accent",
  avanzado: "text-danger",
};

export function NoteCard({ note, index = 0 }: { note: NoteData; index?: number }) {
  const t = useTranslations();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: DURATION.slow, delay: staggerDelay(index), ease: EASE_PREMIUM }}
    >
      <CardLink href={`/notas/${note.slug}`} padding="sm" className="flex flex-col">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-2xl font-semibold tracking-tight">
              {note.sharpEs ?? note.nameEs}
            </p>
            <p className="text-sm text-muted">
              {note.sharpEn ?? note.nameEn}
              {note.flatEn && (
                <span className="text-muted/70"> · {note.flatEs}/{note.flatEn}</span>
              )}
            </p>
          </div>
          <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-mono text-muted">
            {note.frequency.toFixed(1)} Hz
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between text-xs">
          <span className={cn("font-medium", DIFFICULTY_COLOR[note.difficulty])}>
            {t(`difficulty.${note.difficulty}`)}
          </span>
          <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100">
            {t("noteCard.verFicha")}
          </span>
        </div>
      </CardLink>
    </motion.div>
  );
}
