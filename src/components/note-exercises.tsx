import { Clock, Download } from "lucide-react";
import type { NoteData } from "@/lib/notes-data";

interface Exercise {
  level: "Principiante" | "Intermedio" | "Avanzado";
  goal: string;
  minutes: number;
}

function buildExercises(note: NoteData): Exercise[] {
  const name = note.sharpEs ?? note.nameEs;
  return [
    {
      level: "Principiante",
      goal: `Sonido largo sostenido en ${name} durante 4 tiempos, repetido 8 veces, cuidando la estabilidad del aire.`,
      minutes: 5,
    },
    {
      level: "Intermedio",
      goal: `Ligados de ${name} hacia las notas vecinas, trabajando transiciones suaves sin cortar el sonido.`,
      minutes: 8,
    },
    {
      level: "Avanzado",
      goal: `Patrón rítmico con ${name} a distintas dinámicas (piano, forte) y articulaciones (legato, staccato).`,
      minutes: 10,
    },
  ];
}

export function NoteExercises({ note }: { note: NoteData }) {
  const exercises = buildExercises(note);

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
