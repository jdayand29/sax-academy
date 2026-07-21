"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Pause, Play, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { getAudioContext } from "@/lib/audio-engine";
import { MetronomeEngine, type ClickSound } from "@/lib/metronome-engine";
import { Card } from "@/components/ui/card";
import { track } from "@/lib/analytics";

const TIME_SIGNATURES = [
  { label: "2/4", beats: 2 },
  { label: "3/4", beats: 3 },
  { label: "4/4", beats: 4 },
  { label: "5/4", beats: 5 },
  { label: "6/8", beats: 6 },
];

const MIN_BPM = 40;
const MAX_BPM = 240;

export function Metronome() {
  const t = useTranslations("metronome");
  const [bpm, setBpm] = useState(100);
  const [playing, setPlaying] = useState(false);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [accentFirst, setAccentFirst] = useState(true);
  const [sound, setSound] = useState<ClickSound>("click");
  const [activeBeat, setActiveBeat] = useState<number | null>(null);

  useEffect(() => {
    track("metronome_opened");
  }, []);

  const SOUNDS: { id: ClickSound; label: string }[] = [
    { id: "click", label: t("click") },
    { id: "beep", label: t("beep") },
    { id: "wood", label: t("madera") },
  ];

  const engineRef = useRef<MetronomeEngine | null>(null);
  const tapTimesRef = useRef<number[]>([]);

  const bpmRef = useRef(bpm);
  const beatsRef = useRef(beatsPerBar);
  const accentRef = useRef(accentFirst);
  const soundRef = useRef(sound);

  useEffect(() => {
    bpmRef.current = bpm;
    beatsRef.current = beatsPerBar;
    accentRef.current = accentFirst;
    soundRef.current = sound;
  }, [bpm, beatsPerBar, accentFirst, sound]);

  const toggle = () => {
    if (playing) {
      engineRef.current?.stop();
      setPlaying(false);
      setActiveBeat(null);
      return;
    }
    const ctx = getAudioContext();
    if (!engineRef.current) {
      engineRef.current = new MetronomeEngine(ctx, {
        getBpm: () => bpmRef.current,
        getBeatsPerBar: () => beatsRef.current,
        getAccentFirst: () => accentRef.current,
        getSound: () => soundRef.current,
        onBeat: (beat) => setActiveBeat(beat),
      });
    }
    engineRef.current.start();
    setPlaying(true);
  };

  useEffect(() => {
    return () => engineRef.current?.stop();
  }, []);

  const clampBpm = (v: number) => Math.min(MAX_BPM, Math.max(MIN_BPM, v));

  const handleTap = () => {
    const now = performance.now();
    const times = tapTimesRef.current.filter((tt) => now - tt < 2000);
    times.push(now);
    tapTimesRef.current = times.slice(-6);
    if (tapTimesRef.current.length >= 2) {
      const intervals = tapTimesRef.current
        .slice(1)
        .map((tt, i) => tt - tapTimesRef.current[i]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      setBpm(clampBpm(Math.round(60000 / avg)));
    }
  };

  return (
    <Card panel padding="xl" className="mx-auto max-w-2xl">
      <div className="flex flex-col items-center">
        <div className="flex items-end gap-1">
          <span className="text-7xl font-semibold tabular-nums tracking-tight">
            {bpm}
          </span>
          <span className="mb-2 text-lg text-muted">BPM</span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setBpm((b) => clampBpm(b - 1))}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border hover:border-brass-400"
            aria-label={t("bajarTempo")}
          >
            <Minus size={16} />
          </button>

          <input
            type="range"
            min={MIN_BPM}
            max={MAX_BPM}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            aria-label={t("ajustarTempo")}
            aria-valuetext={`${bpm} BPM`}
            className="h-1.5 w-56 cursor-pointer appearance-none rounded-full bg-border accent-[var(--brass-500)] sm:w-72"
          />

          <button
            type="button"
            onClick={() => setBpm((b) => clampBpm(b + 1))}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border hover:border-brass-400"
            aria-label={t("subirTempo")}
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-1.5">
          {Array.from({ length: beatsPerBar }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-3 w-3 rounded-full transition-all duration-100",
                activeBeat === i
                  ? i === 0
                    ? "scale-125 bg-brass-500"
                    : "scale-110 bg-foreground/70"
                  : "bg-border"
              )}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggle}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-brass-500 text-[#14120f] transition-transform hover:scale-105 active:scale-95"
            aria-label={playing ? t("pausar") : t("iniciar")}
          >
            {playing ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleTap}
            className="h-16 rounded-full border border-border px-6 text-sm font-medium hover:border-brass-400"
          >
            {t("tapTempo")}
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            {t("compas")}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {TIME_SIGNATURES.map((ts) => (
              <button
                key={ts.label}
                onClick={() => setBeatsPerBar(ts.beats)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  beatsPerBar === ts.beats
                    ? "bg-brass-500 text-[#14120f]"
                    : "bg-surface-muted text-muted hover:text-foreground"
                )}
              >
                {ts.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">
            {t("sonidoClick")}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {SOUNDS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSound(s.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  sound === s.id
                    ? "bg-brass-500 text-[#14120f]"
                    : "bg-surface-muted text-muted hover:text-foreground"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <label className="mt-8 flex items-center justify-between rounded-2xl bg-surface-muted px-5 py-4">
        <span className="text-sm font-medium">{t("acentuarPrimerTiempo")}</span>
        <input
          type="checkbox"
          checked={accentFirst}
          onChange={(e) => setAccentFirst(e.target.checked)}
          className="h-5 w-5 accent-[var(--brass-500)]"
        />
      </label>
    </Card>
  );
}
