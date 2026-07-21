"use client";

import { useEffect, useRef, useState } from "react";
import Pitchfinder from "pitchfinder";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Mic, MicOff } from "lucide-react";
import { frequencyToNote, type PitchResult } from "@/lib/pitch-utils";
import { cn } from "@/lib/utils";
import { SPRING_FLUID } from "@/lib/motion";
import { Card } from "@/components/ui/card";
import { track } from "@/lib/analytics";

const MIN_FREQ = 60;
const MAX_FREQ = 1500;
const IN_TUNE_CENTS = 5;
const CLOSE_CENTS = 15;

export function Tuner() {
  const t = useTranslations("tuner");
  const [listening, setListening] = useState(false);
  const [pitch, setPitch] = useState<PitchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    track("tuner_opened");
  }, []);

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    streamRef.current = null;
    setListening(false);
    setPitch(null);
  };

  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });
      streamRef.current = stream;

      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new Ctor();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);

      const detectPitch = Pitchfinder.YIN({ sampleRate: ctx.sampleRate });
      const buffer = new Float32Array(analyser.fftSize);

      const tick = () => {
        analyser.getFloatTimeDomainData(buffer);
        const freq = detectPitch(buffer);
        if (freq && freq > MIN_FREQ && freq < MAX_FREQ) {
          setPitch(frequencyToNote(freq));
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
      setListening(true);
    } catch {
      setError(t("errorMicrofono"));
    }
  };

  useEffect(() => () => stop(), []);

  const cents = pitch?.cents ?? 0;
  const inTune = pitch !== null && Math.abs(cents) <= IN_TUNE_CENTS;
  const close = pitch !== null && Math.abs(cents) <= CLOSE_CENTS;

  const statusColor = !pitch
    ? "bg-border"
    : inTune
      ? "bg-success-strong"
      : close
        ? "bg-brass-500"
        : "bg-danger-strong";

  return (
    <Card panel padding="xl" className="mx-auto max-w-lg text-center">
      <div className="mx-auto flex h-64 w-64 flex-col items-center justify-center rounded-full border-4 border-border">
        <span className="text-6xl font-semibold tracking-tight">
          {pitch ? pitch.nameEs : "—"}
        </span>
        <span className="mt-1 text-sm text-muted">
          {pitch ? `${pitch.nameEn}${pitch.octave}` : t("tocaNota")}
        </span>
        {pitch && (
          <span className="mt-3 font-mono text-xs text-muted">
            {pitch.frequency.toFixed(1)} Hz
          </span>
        )}
      </div>

      <div className="relative mx-auto mt-8 h-3 w-full max-w-xs rounded-full bg-surface-muted">
        <div className="absolute left-1/2 top-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-border" />
        <motion.div
          className={cn("absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full", statusColor)}
          animate={{
            left: `calc(${50 + Math.max(-50, Math.min(50, cents))}% - 8px)`,
          }}
          transition={SPRING_FLUID}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted">
        <span>{t("gradosGrave")}</span>
        <span>{t("afinado")}</span>
        <span>{t("gradosAgudo")}</span>
      </div>

      {pitch && (
        <p className="mt-4 text-sm font-medium">
          {inTune ? (
            <span className="text-success">{t("afinadoCheck")}</span>
          ) : cents > 0 ? (
            <span className="text-accent">{t("demasiadoAlto", { cents: Math.abs(cents) })}</span>
          ) : (
            <span className="text-accent">{t("demasiadoBajo", { cents: Math.abs(cents) })}</span>
          )}
        </p>
      )}

      <button
        type="button"
        onClick={listening ? stop : start}
        className={cn(
          "mt-8 inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-colors",
          listening
            ? "bg-danger-strong/10 text-danger-strong hover:bg-danger-strong/20"
            : "bg-brass-500 text-[#14120f] hover:bg-brass-400"
        )}
      >
        {listening ? <MicOff size={16} /> : <Mic size={16} />}
        {listening ? t("detenerAfinador") : t("activarMicrofono")}
      </button>

      {error && <p className="mt-4 text-sm text-danger-strong">{error}</p>}
    </Card>
  );
}
