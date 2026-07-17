"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { SAX_KEYS, type Finger } from "@/lib/fingering-keys";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { SPRING_SNAPPY } from "@/lib/motion";

interface FingeringDiagramProps {
  fingering: string[];
}

type View = "keys" | "hands" | "full";

export function FingeringDiagram({ fingering }: FingeringDiagramProps) {
  const t = useTranslations("fingering");
  const [view, setView] = useState<View>("keys");
  const pressed = new Set(fingering);

  const tabs: { id: View; label: string }[] = [
    { id: "keys", label: t("diagramaLlaves") },
    { id: "hands", label: t("dedosPorMano") },
    { id: "full", label: t("saxofonCompleto") },
  ];

  return (
    <Card panel padding="lg">
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => (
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
    </Card>
  );
}

/**
 * Vista principal — referencia Tomplay: el saxofón es el protagonista de
 * toda la pantalla de nota, grande y limpio, con cada llave interactiva
 * (hover/foco muestra su nombre real, no solo un punto genérico).
 */
function KeysView({ pressed }: { pressed: Set<string> }) {
  const t = useTranslations("fingering");
  const locale = useLocale() as AppLocale;
  const [activeKeyId, setActiveKeyId] = useState<string | null>(null);
  const activeKey = SAX_KEYS.find((k) => k.id === activeKeyId);

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_auto]">
      <div>
        <div className="relative mx-auto aspect-[2/5] w-full max-w-sm">
          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
            <path
              d="M 46 4 L 42 10 L 40 60 Q 40 80 55 88 Q 68 94 66 82 Q 64 72 52 70 L 44 62 L 46 4 Z"
              className="fill-surface-muted stroke-border"
              strokeWidth={0.6}
            />
            {SAX_KEYS.map((key) => {
              const active = pressed.has(key.id);
              const radius = key.group === "thumb" ? 4 : key.group === "main" ? 3.6 : 2.6;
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
                    <motion.circle
                      cx={key.x}
                      cy={key.y}
                      r={radius + 2.5}
                      className="fill-brass-500/25"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.5, 0.9, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  {activeKeyId === key.id && !active && (
                    <circle cx={key.x} cy={key.y} r={radius + 1.5} className="fill-none stroke-accent" strokeWidth={0.5} />
                  )}
                  <motion.circle
                    cx={key.x}
                    cy={key.y}
                    r={radius}
                    className={cn(
                      "stroke-2 transition-colors",
                      active ? "fill-brass-500 stroke-brass-600" : "fill-surface stroke-border"
                    )}
                    animate={{ scale: active ? 1.15 : 1 }}
                    transition={SPRING_SNAPPY}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 h-10 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeKey?.id ?? "hint"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="text-sm font-medium text-foreground"
            >
              {activeKey ? activeKey.nombre[locale] ?? activeKey.nombre.es : t("pasaElMouse")}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <ul className="flex flex-col gap-2 self-center text-sm">
        <li className="flex items-center gap-2 text-muted">
          <span className="h-3 w-3 rounded-full bg-brass-500" /> {t("llavePresionada")}
        </li>
        <li className="flex items-center gap-2 text-muted">
          <span className="h-3 w-3 rounded-full border-2 border-border bg-surface" /> {t("llaveLibre")}
        </li>
      </ul>
    </div>
  );
}

function HandsView({ pressed }: { pressed: Set<string> }) {
  const t = useTranslations("fingering");
  const left = SAX_KEYS.filter((k) => k.hand === "L" && pressed.has(k.id));
  const right = SAX_KEYS.filter((k) => k.hand === "R" && pressed.has(k.id));

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <HandCard title={t("manoIzquierda")} activeFingers={left.map((k) => k.finger)} />
      <HandCard title={t("manoDerecha")} activeFingers={right.map((k) => k.finger)} />
    </div>
  );
}

function HandCard({
  title,
  activeFingers,
}: {
  title: string;
  activeFingers: Finger[];
}) {
  const t = useTranslations("fingering");
  const fingers: Finger[] = ["thumb", "index", "middle", "ring", "pinky"];
  const activeSet = new Set(activeFingers);
  const FINGER_KEY: Record<Finger, string> = {
    thumb: "pulgar",
    index: "indice",
    middle: "medio",
    ring: "anular",
    pinky: "menique",
  };

  return (
    <div className="rounded-2xl bg-surface-muted p-6">
      <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
      <div className="flex flex-col gap-2">
        {fingers.map((finger) => {
          const active = activeSet.has(finger);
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
              <span>{t(FINGER_KEY[finger])}</span>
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
      {activeFingers.length === 0 && (
        <p className="mt-3 text-xs text-muted">{t("manoRelajada")}</p>
      )}
    </div>
  );
}

function FullSaxView({ pressed }: { pressed: Set<string> }) {
  const t = useTranslations("fingering");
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
      <p className="mt-4 text-center text-xs text-muted">{t("vistaGeneral")}</p>
    </div>
  );
}
