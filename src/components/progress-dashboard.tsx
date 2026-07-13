"use client";

import { useEffect, useState } from "react";
import { Flame, Music4, Star, Timer } from "lucide-react";
import {
  getLevel,
  loadProgress,
  logPracticeMinutes,
  type ProgressState,
} from "@/lib/progress-store";
import { getNoteBySlug } from "@/lib/notes-data";

export function ProgressDashboard() {
  const [state, setState] = useState<ProgressState | null>(null);
  const [minutesInput, setMinutesInput] = useState("10");

  useEffect(() => {
    // Necesario: localStorage solo existe en cliente, así que el estado
    // inicial correcto no puede conocerse hasta después de hidratar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(loadProgress());
  }, []);

  if (!state) {
    return <div className="h-64 animate-pulse rounded-3xl bg-surface-muted" />;
  }

  const level = getLevel(state.xp);
  const recentNotes = state.completedLessons
    .slice(-6)
    .reverse()
    .map((slug) => getNoteBySlug(slug)?.sharpEs ?? getNoteBySlug(slug)?.nameEs ?? slug);

  const stats = [
    { icon: Star, label: "Nivel", value: level },
    { icon: Music4, label: "XP", value: state.xp },
    { icon: Flame, label: "Racha (días)", value: state.streakCurrent },
    { icon: Timer, label: "Minutos practicados", value: state.totalPracticeMinutes },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brass-500/10 text-accent">
              <Icon size={18} />
            </div>
            <p className="mt-4 text-3xl font-semibold tabular-nums">{value}</p>
            <p className="text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h3 className="font-semibold">Últimas notas aprendidas</h3>
          {recentNotes.length === 0 ? (
            <p className="mt-3 text-sm text-muted">
              Todavía no marcaste ninguna nota como aprendida. Ve a la sección
              de Notas y empieza por Sol, La o Si.
            </p>
          ) : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {recentNotes.map((note, i) => (
                <li key={`${note}-${i}`} className="rounded-full bg-surface-muted px-3 py-1.5 text-sm">
                  {note}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h3 className="font-semibold">Registrar sesión de práctica</h3>
          <p className="mt-2 text-sm text-muted">
            Suma los minutos que acabas de practicar para llevar tu cuenta y
            mantener la racha.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const minutes = Number(minutesInput);
              if (minutes > 0) {
                setState(logPracticeMinutes(minutes));
              }
            }}
            className="mt-4 flex gap-2"
          >
            <input
              type="number"
              min={1}
              value={minutesInput}
              onChange={(e) => setMinutesInput(e.target.value)}
              className="w-24 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brass-400"
            />
            <button
              type="submit"
              className="rounded-full bg-brass-500 px-5 py-2 text-sm font-medium text-[#14120f] hover:bg-brass-400"
            >
              Registrar
            </button>
          </form>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Tu progreso se guarda solo en este navegador (localStorage) — no
        requiere cuenta ni conexión.
      </p>
    </div>
  );
}
