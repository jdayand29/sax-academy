"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SAX_KEYS } from "@/lib/fingering-keys";
import { cn } from "@/lib/utils";

const FINGER_LABELS: Record<string, string> = {
  octave: "Pulgar izquierdo",
  lh1: "Índice izquierdo",
  lh2: "Medio izquierdo",
  lh3: "Anular izquierdo",
  bis: "Índice izquierdo (llave Bis)",
  gsharp: "Meñique izquierdo",
  lowCs: "Meñique izquierdo",
  lowB: "Meñique izquierdo",
  lowBb: "Meñique izquierdo",
  rh1: "Índice derecho",
  rh2: "Medio derecho",
  rh3: "Anular derecho",
  sideFs: "Índice derecho (lateral)",
  lowC: "Meñique derecho",
  lowEb: "Meñique derecho",
};

interface FingeringDiagramProps {
  fingering: string[];
}

type View = "keys" | "hands" | "full";

export function FingeringDiagram({ fingering }: FingeringDiagramProps) {
  const [view, setView] = useState<View>("keys");
  const pressed = new Set(fingering);

  return (
    <div className="rounded-3xl border border-border bg-surface p-6 md:p-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            { id: "keys", label: "Diagrama de llaves" },
            { id: "hands", label: "Dedos por mano" },
            { id: "full", label: "Saxofón completo" },
          ] as { id: View; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setView(tab.id)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-medium transition-colors md:text-sm",
              view === tab.id
                ? "bg-brass-500 text-[#14120f]"
                : "bg-surface-muted text-muted hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {view === "keys" && <KeysView pressed={pressed} />}
      {view === "hands" && <HandsView pressed={pressed} />}
      {view === "full" && <FullSaxView pressed={pressed} />}
    </div>
  );
}

function KeysView({ pressed }: { pressed: Set<string> }) {
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_auto]">
      <div className="relative mx-auto aspect-[3/5] w-full max-w-xs">
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <path
            d="M 46 4 L 42 10 L 40 60 Q 40 80 55 88 Q 68 94 66 82 Q 64 72 52 70 L 44 62 L 46 4 Z"
            className="fill-surface-muted stroke-border"
            strokeWidth={0.6}
          />
          {SAX_KEYS.map((key) => {
            const active = pressed.has(key.id);
            return (
              <g key={key.id}>
                <motion.circle
                  cx={key.x}
                  cy={key.y}
                  r={key.group === "thumb" ? 4 : key.group === "main" ? 3.6 : 2.6}
                  className={cn(
                    "stroke-2 transition-colors",
                    active
                      ? "fill-brass-500 stroke-brass-600"
                      : "fill-surface stroke-border"
                  )}
                  animate={{ scale: active ? 1.15 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="flex flex-col gap-2 self-center text-sm">
        <li className="flex items-center gap-2 text-muted">
          <span className="h-3 w-3 rounded-full bg-brass-500" /> Llave presionada
        </li>
        <li className="flex items-center gap-2 text-muted">
          <span className="h-3 w-3 rounded-full border-2 border-border bg-surface" /> Llave libre
        </li>
      </ul>
    </div>
  );
}

function HandsView({ pressed }: { pressed: Set<string> }) {
  const left = SAX_KEYS.filter((k) => k.hand === "L" && pressed.has(k.id));
  const right = SAX_KEYS.filter((k) => k.hand === "R" && pressed.has(k.id));

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <HandCard title="Mano izquierda" activeKeys={left} />
      <HandCard title="Mano derecha" activeKeys={right} />
    </div>
  );
}

function HandCard({
  title,
  activeKeys,
}: {
  title: string;
  activeKeys: { id: string; label: string }[];
}) {
  const fingers = ["Pulgar", "Índice", "Medio", "Anular", "Meñique"];
  const activeFingerNames = new Set(
    activeKeys.map((k) => FINGER_LABELS[k.id]?.split(" ")[0])
  );

  return (
    <div className="rounded-2xl bg-surface-muted p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
      <div className="flex flex-col gap-2">
        {fingers.map((finger) => {
          const active = activeFingerNames.has(finger);
          return (
            <div
              key={finger}
              className={cn(
                "flex items-center justify-between rounded-xl border px-4 py-2.5 text-sm transition-colors",
                active
                  ? "border-brass-400 bg-brass-50 text-brass-900 dark:bg-brass-900/20 dark:text-brass-100"
                  : "border-border text-muted"
              )}
            >
              <span>{finger}</span>
              <span
                className={cn(
                  "h-2.5 w-2.5 rounded-full",
                  active ? "bg-brass-500" : "bg-border"
                )}
              />
            </div>
          );
        })}
      </div>
      {activeKeys.length === 0 && (
        <p className="mt-3 text-xs text-muted">Esta mano permanece relajada, sin presionar llaves.</p>
      )}
    </div>
  );
}

function FullSaxView({ pressed }: { pressed: Set<string> }) {
  return (
    <div className="mx-auto max-w-sm">
      <svg viewBox="0 0 100 140" className="h-auto w-full">
        <path
          d="M 44 2 L 40 6 L 38 8 L 46 6 L 46 20 L 42 100 Q 42 122 60 130 Q 78 137 75 122 Q 73 108 58 104 L 46 92 L 46 20 Z"
          className="fill-surface-muted stroke-border"
          strokeWidth={0.6}
        />
        <ellipse cx={42} cy={4} rx={5} ry={2.4} className="fill-surface-muted stroke-border" strokeWidth={0.6} />
        {SAX_KEYS.map((key) => {
          const active = pressed.has(key.id);
          return (
            <circle
              key={key.id}
              cx={key.x * 0.66 + 12}
              cy={key.y * 1.15 + 10}
              r={active ? 2.4 : 1.6}
              className={cn(active ? "fill-brass-500" : "fill-border")}
            />
          );
        })}
      </svg>
      <p className="mt-4 text-center text-xs text-muted">
        Vista general del instrumento — las llaves activas para esta nota se
        muestran en dorado.
      </p>
    </div>
  );
}
