"use client";

import { useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import type { NoteData } from "@/lib/notes-data";
import { playNoteSequence } from "@/lib/scale-audio";
import { cn } from "@/lib/utils";

const SPEEDS = [
  { label: "Lento", duration: 0.7 },
  { label: "Normal", duration: 0.42 },
  { label: "Rápido", duration: 0.24 },
];

export function ScalePlayer({ notes }: { notes: NoteData[] }) {
  const [playing, setPlaying] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(1);
  const sourcesRef = useRef<AudioBufferSourceNode[]>([]);

  const stop = () => {
    sourcesRef.current.forEach((s) => {
      try {
        s.stop();
      } catch {
        // ya estaba detenido
      }
    });
    sourcesRef.current = [];
    setPlaying(false);
  };

  const play = async () => {
    stop();
    setPlaying(true);
    const { endsAt, sources } = await playNoteSequence(notes, SPEEDS[speedIndex].duration);
    sourcesRef.current = sources;
    const ctx = sources[0]?.context;
    const remainingMs = ctx ? (endsAt - ctx.currentTime) * 1000 : 0;
    window.setTimeout(() => setPlaying(false), Math.max(0, remainingMs));
  };

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface p-5">
      <button
        type="button"
        onClick={playing ? stop : play}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brass-500 text-[#14120f] transition-transform hover:scale-105 active:scale-95"
        aria-label={playing ? "Detener escala" : "Reproducir escala"}
      >
        {playing ? <Square size={18} /> : <Play size={18} className="ml-0.5" />}
      </button>

      <div className="flex gap-1.5">
        {SPEEDS.map((speed, i) => (
          <button
            key={speed.label}
            onClick={() => setSpeedIndex(i)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              speedIndex === i
                ? "bg-brass-500 text-[#14120f]"
                : "bg-surface-muted text-muted hover:text-foreground"
            )}
          >
            {speed.label}
          </button>
        ))}
      </div>

      <span className="text-sm text-muted">
        {playing ? "Reproduciendo escala…" : `${notes.length} notas`}
      </span>
    </div>
  );
}
