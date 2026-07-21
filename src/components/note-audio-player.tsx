"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Square, Repeat } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { getAudioContext, loadAudioBuffer } from "@/lib/audio-engine";
import { Card } from "@/components/ui/card";

interface NoteAudioPlayerProps {
  src: string;
  label: string;
}

export function NoteAudioPlayer({ src, label }: NoteAudioPlayerProps) {
  const t = useTranslations("audioPlayer");
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  const stop = () => {
    sourceRef.current?.stop();
    sourceRef.current = null;
    setPlaying(false);
  };

  const play = async () => {
    setError(false);
    setLoading(true);
    try {
      const ctx = getAudioContext();
      const buffer = await loadAudioBuffer(src);
      stop();
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = loop;
      source.playbackRate.value = speed;
      source.connect(ctx.destination);
      source.onended = () => setPlaying(false);
      source.start();
      sourceRef.current = source;
      setPlaying(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sourceRef.current) {
      sourceRef.current.playbackRate.value = speed;
    }
  }, [speed]);

  useEffect(() => {
    return () => {
      sourceRef.current?.stop();
    };
  }, []);

  return (
    <Card padding="sm">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={playing ? stop : play}
          disabled={loading}
          aria-label={playing ? t("detenerAudio") : t("reproducirAudio")}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brass-500 text-[#14120f] transition-transform hover:scale-105 active:scale-95 disabled:opacity-60"
        >
          {playing ? <Square size={18} /> : <Play size={18} className="ml-0.5" />}
        </button>

        <div className="flex-1">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-xs text-muted">
            {loading ? t("cargando") : error ? t("errorCarga") : playing ? t("reproduciendo") : t("listo")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLoop((v) => !v)}
          aria-pressed={loop}
          aria-label={t("repetirBucle")}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
            loop
              ? "border-brass-400 bg-brass-50 text-accent dark:bg-brass-900/30"
              : "border-border text-muted hover:text-foreground"
          )}
        >
          <Repeat size={15} />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-xs text-muted">{t("velocidad")}</span>
        <input
          type="range"
          min={0.5}
          max={1.5}
          step={0.05}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          aria-label={t("velocidad")}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-border accent-[var(--brass-500)]"
        />
        <span className="w-10 text-right text-xs tabular-nums text-muted">
          {speed.toFixed(2)}x
        </span>
      </div>
    </Card>
  );
}
