import { Clock, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";

export interface ExerciseItem {
  level: string;
  goal: string;
  minutes: number;
}

/**
 * Renderiza los 3 niveles de práctica (principiante/intermedio/avanzado)
 * para una nota o una escala. Antes existían dos componentes casi
 * idénticos (NoteExercises, ScaleExercises); este no conoce el dominio
 * (nota vs. escala) — el caller arma `items` con su propio namespace de
 * traducción y este componente solo se encarga del layout.
 */
export function ExerciseList({ items }: { items: ExerciseItem[] }) {
  const t = useTranslations("exercises");

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((ex) => (
        <Card key={ex.level} className="flex flex-col">
          <span className="text-xs font-medium uppercase tracking-wide text-accent">
            {ex.level}
          </span>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/90">{ex.goal}</p>
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Clock size={13} /> {ex.minutes} {t("min")}
            </span>
            <button
              type="button"
              disabled
              className="flex items-center gap-1.5 text-muted/60"
              title={t("pdfTitle")}
            >
              <Download size={13} /> {t("pdf")}
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}
