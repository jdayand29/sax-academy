"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Play, Square } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import type { NoteData } from "@/content/notes-data";
import { SAX_KEYS, type Finger } from "@/lib/fingering-keys";
import { getAudioContext, loadAudioBuffer } from "@/lib/audio-engine";
import { VexStaff } from "@/components/vex-staff";
import { cn } from "@/lib/utils";
import { EASE_PREMIUM, SPRING_SNAPPY } from "@/lib/motion";

type Estado = "idle" | "cargando" | "sonando";

/**
 * Paleta fija del saxofón: el instrumento no cambia de color con el tema
 * claro/oscuro de la app. Los tokens --brass-* sí se invierten a propósito
 * en modo oscuro (para mantener contraste en botones/acentos) — reutilizarlos
 * acá hacía que las llaves sin presionar se vieran como agujeros negros
 * sobre el latón en modo oscuro. Un saxofón real no hace eso.
 */
const SAX_BODY_LIGHT = "#e6bd6c";
const SAX_BODY_MID = "#cf9330";
const SAX_BODY_DARK = "#8c581e";
const SAX_STROKE = "#71461f";
const SAX_BELL_SHADOW = "#5e3b1d";
const KEY_OPEN = "#faf5ea";
const KEY_OPEN_STROKE = "#c9bda3";
const KEY_PRESSED_LIGHT = "#e6bd6c";
const KEY_PRESSED_DARK = "#b07423";
const KEY_HOVER_RING = "#b07423";

/**
 * La pantalla insignia del producto: nota, pentagrama, saxofón y audio
 * como una sola escena sincronizada, no cuatro tarjetas sueltas. Referencia
 * Tomplay, con la ambición explícita de superarla — ver conversación de
 * producto del 2026-07-20. Vive solo acá (no en FingeringDiagram/
 * NoteAudioPlayer, que siguen sirviendo a /notas como herramienta de
 * referencia con sus propias vistas) porque esta pantalla tiene un único
 * propósito: la lección de una nota, y merece cero compromisos de diseño
 * por compartir código con un caso de uso distinto.
 */
export function NoteLessonStage({ nota, nombre }: { nota: NoteData; nombre: string }) {
  const t = useTranslations("noteStage");
  const [estado, setEstado] = useState<Estado>("idle");
  const [durationMs, setDurationMs] = useState(1200);
  const [playToken, setPlayToken] = useState(0);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const sonando = estado === "sonando";

  const detener = () => {
    sourceRef.current?.stop();
    sourceRef.current = null;
    setEstado("idle");
  };

  const reproducir = async () => {
    if (estado === "sonando") {
      detener();
      return;
    }
    if (estado === "cargando") return;
    setEstado("cargando");
    try {
      const ctx = getAudioContext();
      const buffer = await loadAudioBuffer(nota.audio);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => {
        sourceRef.current = null;
        setEstado((e) => (e === "sonando" ? "idle" : e));
      };
      setDurationMs(buffer.duration * 1000);
      setPlayToken((n) => n + 1);
      source.start();
      sourceRef.current = source;
      setEstado("sonando");
    } catch {
      setEstado("idle");
    }
  };

  useEffect(() => {
    return () => {
      sourceRef.current?.stop();
    };
  }, []);

  const pressed = new Set(nota.fingering);
  const staffNote = `${nota.pitchClass}${nota.octave}/w`;

  return (
    <div className="relative overflow-hidden rounded-panel border border-border bg-surface">
      <AmbientGlow sonando={sonando} />

      <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10">
        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-border/70 bg-background/50 px-5 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-semibold tracking-tight">{nombre}</span>
              <span className="font-mono text-xs text-muted">{nota.frequency.toFixed(1)} Hz</span>
            </div>
            <motion.div
              className="relative mt-1 flex justify-center overflow-x-hidden rounded-xl"
              animate={{ scale: sonando ? [1, 1.025, 1] : 1 }}
              transition={{ duration: Math.min(durationMs / 1000, 1.1), ease: EASE_PREMIUM }}
            >
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-xl bg-brass-500/10"
                animate={{ opacity: sonando ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
              <VexStaff notes={staffNote} time="4/4" width={220} height={110} />
            </motion.div>
          </div>

          <div className="flex items-center gap-6 px-1">
            <PlayButton
              estado={estado}
              durationMs={durationMs}
              playToken={playToken}
              onPress={reproducir}
              label={sonando ? t("detener", { nombre }) : t("reproducir", { nombre })}
            />
            <Waveform sonando={sonando} />
          </div>

          <FingerMap pressed={pressed} />
        </div>

        <Saxophone pressed={pressed} sonando={sonando} playToken={playToken} />
      </div>
    </div>
  );
}

function AmbientGlow({ sonando }: { sonando: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-500/15 blur-[110px]"
      animate={{ opacity: sonando ? 0.9 : 0.4, scale: sonando ? 1.08 : 1 }}
      transition={{ duration: 0.6, ease: EASE_PREMIUM }}
    />
  );
}

function PlayButton({
  estado,
  durationMs,
  playToken,
  onPress,
  label,
}: {
  estado: Estado;
  durationMs: number;
  playToken: number;
  onPress: () => void;
  label: string;
}) {
  const sonando = estado === "sonando";
  const cargando = estado === "cargando";
  const r = 30;
  const circumference = 2 * Math.PI * r;

  return (
    <button
      type="button"
      onClick={onPress}
      disabled={cargando}
      aria-label={label}
      className="group relative flex h-[72px] w-[72px] shrink-0 items-center justify-center"
    >
      <svg viewBox="0 0 72 72" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx={36} cy={36} r={r} className="fill-none stroke-border" strokeWidth={2} />
        <motion.circle
          key={playToken}
          cx={36}
          cy={36}
          r={r}
          strokeWidth={2}
          strokeLinecap="round"
          className="fill-none stroke-brass-500"
          style={{ strokeDasharray: circumference }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: sonando ? 0 : circumference }}
          transition={{ duration: sonando ? durationMs / 1000 : 0.4, ease: "linear" }}
        />
      </svg>
      <span
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-brass-400 to-brass-600 text-[#14120f] shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition-transform group-active:scale-90",
          cargando && "opacity-70"
        )}
      >
        {cargando ? (
          <motion.span
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            className="h-4 w-4 rounded-full border-2 border-[#14120f]/30 border-t-[#14120f]"
          />
        ) : sonando ? (
          <Square size={20} />
        ) : (
          <Play size={20} className="ml-0.5" />
        )}
      </span>
    </button>
  );
}

function Waveform({ sonando }: { sonando: boolean }) {
  const bars = [0, 1, 2, 3, 4];
  return (
    <div className="flex h-8 items-end gap-1" aria-hidden>
      {bars.map((i) => (
        <motion.span
          key={i}
          className="w-1 rounded-full bg-brass-500/70"
          initial={{ height: "18%" }}
          animate={
            sonando
              ? { height: ["30%", "100%", "45%", "80%", "30%"] }
              : { height: "18%" }
          }
          transition={
            sonando
              ? { duration: 0.9 + i * 0.07, repeat: Infinity, ease: "easeInOut", delay: i * 0.06 }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

/**
 * Silueta propia (no reutiliza la de FingeringDiagram): cuerpo con
 * degradé metálico, campana con sombra interior y una sola llave que
 * "respira" con un pulso doble en el instante justo en que arranca el
 * audio — no un parpadeo infinito, para que el movimiento comunique algo
 * (la nota está sonando ahora) en vez de decorar sin motivo.
 */
function Saxophone({
  pressed,
  sonando,
  playToken,
}: {
  pressed: Set<string>;
  sonando: boolean;
  playToken: number;
}) {
  const t = useTranslations("fingering");
  const locale = useLocale() as AppLocale;
  const [activeKeyId, setActiveKeyId] = useState<string | null>(null);
  const activeKey = SAX_KEYS.find((k) => k.id === activeKeyId);

  return (
    <div>
      <div className="relative mx-auto aspect-[10/14] w-full max-w-[260px] lg:max-w-[320px]">
        <svg viewBox="0 0 100 140" className="h-full w-full overflow-visible drop-shadow-[0_18px_28px_rgba(0,0,0,0.18)]">
          <defs>
            <linearGradient id="saxBodyGrad" x1="15%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor={SAX_BODY_LIGHT} />
              <stop offset="45%" stopColor={SAX_BODY_MID} />
              <stop offset="100%" stopColor={SAX_BODY_DARK} />
            </linearGradient>
            <radialGradient id="keyPressedGrad" cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor={KEY_PRESSED_LIGHT} />
              <stop offset="100%" stopColor={KEY_PRESSED_DARK} />
            </radialGradient>
            <filter id="bellShadowBlur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </defs>

          <path
            d="M 44 2 L 39 8 L 37 11 L 47 9 L 48 24 L 44 96 Q 44 116 62 124 Q 84 133 81 114 Q 79 100 60 97 L 40 90 L 38 24 Z"
            fill="url(#saxBodyGrad)"
            stroke={SAX_STROKE}
            strokeWidth={0.6}
          />
          <path
            d="M 40 26 L 37.5 88"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth={0.8}
            strokeLinecap="round"
          />
          <ellipse
            cx={73}
            cy={117}
            rx={7}
            ry={11}
            fill={SAX_BELL_SHADOW}
            opacity={0.28}
            filter="url(#bellShadowBlur)"
          />

          {SAX_KEYS.map((key) => {
            const cx = key.x * 0.66 + 12;
            const cy = key.y * 1.15 + 10;
            const active = pressed.has(key.id);
            const radius = key.group === "thumb" ? 3.6 : key.group === "main" ? 3.2 : 2.4;

            return (
              <g
                key={key.id}
                role="button"
                tabIndex={0}
                aria-label={key.nombre[locale] ?? key.nombre.es}
                onMouseEnter={() => setActiveKeyId(key.id)}
                onMouseLeave={() => setActiveKeyId((id) => (id === key.id ? null : id))}
                onFocus={() => setActiveKeyId(key.id)}
                onBlur={() => setActiveKeyId((id) => (id === key.id ? null : id))}
                className="cursor-pointer outline-none"
              >
                {active && (
                  <circle cx={cx} cy={cy} r={radius + 2.2} fill={SAX_BODY_LIGHT} opacity={0.25} />
                )}
                {active && sonando && (
                  <motion.circle
                    key={`${key.id}-${playToken}`}
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke={SAX_BODY_LIGHT}
                    strokeWidth={0.8}
                    initial={{ r: radius, opacity: 0.9 }}
                    animate={{ r: radius + 5, opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut", repeat: 1, repeatDelay: 0.35 }}
                  />
                )}
                {activeKeyId === key.id && (
                  <circle cx={cx} cy={cy} r={radius + 1.4} fill="none" stroke={KEY_HOVER_RING} strokeWidth={0.6} />
                )}
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill={active ? "url(#keyPressedGrad)" : KEY_OPEN}
                  stroke={active ? SAX_STROKE : KEY_OPEN_STROKE}
                  strokeWidth={0.7}
                  animate={{ scale: active && sonando ? 1.12 : active ? 1.05 : 1 }}
                  transition={SPRING_SNAPPY}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 h-5 text-center text-xs text-muted">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeKey?.id ?? "hint"}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {activeKey ? activeKey.nombre[locale] ?? activeKey.nombre.es : t("pasaElMouse")}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

const FINGERS: Finger[] = ["thumb", "index", "middle", "ring", "pinky"];
const FINGER_KEY: Record<Finger, string> = {
  thumb: "pulgar",
  index: "indice",
  middle: "medio",
  ring: "anular",
  pinky: "menique",
};

function FingerMap({ pressed }: { pressed: Set<string> }) {
  const t = useTranslations("fingering");
  const left = new Set(SAX_KEYS.filter((k) => k.hand === "L" && pressed.has(k.id)).map((k) => k.finger));
  const right = new Set(SAX_KEYS.filter((k) => k.hand === "R" && pressed.has(k.id)).map((k) => k.finger));

  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border/70 bg-background/50 px-5 py-4 sm:grid-cols-2">
      <HandRow label={t("manoIzquierda")} active={left} />
      <HandRow label={t("manoDerecha")} active={right} />
    </div>
  );
}

function HandRow({ label, active }: { label: string; active: Set<Finger> }) {
  const t = useTranslations("fingering");
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-muted">{label}</span>
      <div className="flex gap-2">
        {FINGERS.map((f) => (
          <span
            key={f}
            title={t(FINGER_KEY[f])}
            className={cn(
              "h-3 w-3 rounded-full border transition-colors",
              active.has(f)
                ? "border-brass-600 bg-brass-500"
                : "border-border bg-transparent"
            )}
          />
        ))}
      </div>
    </div>
  );
}
