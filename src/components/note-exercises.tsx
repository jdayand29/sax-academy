import { Clock, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import type { NoteData } from "@/lib/notes-data";

export function NoteExercises({ note }: { note: NoteData }) {
  const t = useTranslations("exercises");
  const tGoals = useTranslations("noteExerciseGoals");
  const name = note.sharpEs ?? note.nameEs;

  const exercises = [
    { level: t("principiante"), goal: tGoals("goal1", { name }), minutes: 5 },
    { level: t("intermedio"), goal: tGoals("goal2", { name }), minutes: 8 },
    { level: t("avanzado"), goal: tGoals("goal3", { name }), minutes: 10 },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {exercises.map((ex) => (
        <div key={ex.level} className="flex flex-col rounded-2xl border border-border bg-surface p-6">
          <span className="text-xs font-medium uppercase tracking-wide text-accent">
            {ex.level}
          </span>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">
            {ex.goal}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Clock size={13} /> {ex.minutes} {t("min")}
            </span>
            <button
              type="button"
              disabled
              className="flex items-center gap-1.5 text-muted/60"
              title={tGoals("pdfTitle")}
            >
              <Download size={13} /> {t("pdf")}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
