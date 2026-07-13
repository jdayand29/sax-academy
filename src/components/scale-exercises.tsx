import { Clock, Download } from "lucide-react";
import type { ScaleType } from "@/lib/scales-data";

interface Exercise {
  level: "Principiante" | "Intermedio" | "Avanzado";
  goal: string;
  minutes: number;
}

function buildExercises(scale: ScaleType): Exercise[] {
  const name = scale.nameEs;
  return [
    {
      level: "Principiante",
      goal: `Toca ${name} ascendente y descendente en negras a 60 BPM, cuidando la digitación de cada nota.`,
      minutes: 6,
    },
    {
      level: "Intermedio",
      goal: `Toca ${name} en terceras (saltando una nota) ascendente y descendente, a 80 BPM.`,
      minutes: 8,
    },
    {
      level: "Avanzado",
      goal: `Improvisa un fraseo corto de 4 compases usando solo las notas de ${name}, sin repetir el mismo patrón dos veces.`,
      minutes: 12,
    },
  ];
}

export function ScaleExercises({ scale }: { scale: ScaleType }) {
  const exercises = buildExercises(scale);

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
              <Clock size={13} /> {ex.minutes} min
            </span>
            <button
              type="button"
              disabled
              className="flex items-center gap-1.5 text-muted/60"
              title="PDF disponible próximamente"
            >
              <Download size={13} /> PDF
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
