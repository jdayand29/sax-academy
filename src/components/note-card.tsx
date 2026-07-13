"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { NoteData } from "@/lib/notes-data";
import { cn } from "@/lib/utils";

const DIFFICULTY_LABEL: Record<NoteData["difficulty"], string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

const DIFFICULTY_COLOR: Record<NoteData["difficulty"], string> = {
  principiante: "text-emerald-600 dark:text-emerald-400",
  intermedio: "text-accent",
  avanzado: "text-rose-600 dark:text-rose-400",
};

export function NoteCard({ note, index = 0 }: { note: NoteData; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        href={`/notas/${note.slug}`}
        className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-1 hover:border-brass-400 hover:shadow-lg hover:shadow-brass-500/5"
      >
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
            {DIFFICULTY_LABEL[note.difficulty]}
          </span>
          <span className="text-accent opacity-0 transition-opacity group-hover:opacity-100">
            Ver ficha →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
