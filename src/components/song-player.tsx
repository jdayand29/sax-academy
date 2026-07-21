"use client";

import { useRef, useState } from "react";
import { Play, Square } from "lucide-react";
import { useTranslations } from "next-intl";
import type { CancionNota } from "@/content/songs-data";
import { playSongSequence } from "@/lib/song-audio";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

const VELOCIDADES = [0.7, 1, 1.3];

export function SongPlayer({
  secuencia,
  onPlayingChange,
}: {
  secuencia: CancionNota[];
  /** Permite a un contenedor (p. ej. LessonStageShell) sincronizar su
   * propio brillo ambiente con la reproducción. */
  onPlayingChange?: (playing: boolean) => void;
}) {
  const t = useTranslations("scalePlayer");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [velocidadIndex, setVelocidadIndex] = useState(1);
  const sourcesRef = useRef<AudioBufferSourceNode[]>([]);

  const setPlayingState = (value: boolean) => {
    setPlaying(value);
    onPlayingChange?.(value);
  };

  const stop = () => {
    sourcesRef.current.forEach((s) => {
      try {
        s.stop();
      } catch {
        // ya estaba detenido
      }
    });
    sourcesRef.current = [];
    setPlayingState(false);
  };

  const play = async () => {
    stop();
    setError(false);
    setPlayingState(true);
    try {
      const { endsAt, sources } = await playSongSequence(secuencia, VELOCIDADES[velocidadIndex]);
      sourcesRef.current = sources;
      const ctx = sources[0]?.context;
      const remainingMs = ctx ? (endsAt - ctx.currentTime) * 1000 : 0;
      window.setTimeout(() => setPlayingState(false), Math.max(0, remainingMs));
    } catch {
      setPlayingState(false);
      setError(true);
    }
  };

  return (
    <Card padding="sm" className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={playing ? stop : play}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brass-500 text-[#14120f] transition-transform hover:scale-105 active:scale-95"
        aria-label={playing ? t("detenerEscala") : t("reproducirEscala")}
      >
        {playing ? <Square size={18} /> : <Play size={18} className="ml-0.5" />}
      </button>

      <div className="flex gap-1.5">
        {VELOCIDADES.map((v, i) => (
          <button
            key={v}
            onClick={() => setVelocidadIndex(i)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
              velocidadIndex === i
                ? "bg-brass-500 text-[#14120f]"
                : "bg-surface-muted text-muted hover:text-foreground"
            )}
          >
            {v}x
          </button>
        ))}
      </div>

      {error && <span className="text-sm text-danger">{t("errorAudio")}</span>}
    </Card>
  );
}
