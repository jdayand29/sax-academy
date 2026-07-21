"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { SAX_KEYS } from "@/lib/fingering-keys";
import { getNoteBySlug } from "@/content/notes-data";
import { getAudioContext, loadAudioBuffer } from "@/lib/audio-engine";
import { SPRING_SNAPPY } from "@/lib/motion";

const SOL_FINGERING = new Set(["lh1", "lh2", "lh3"]);
const NOTA_DEMO = getNoteBySlug("sol")!;

/**
 * La demostración del hero de Home es deliberadamente UNA sola nota, no un
 * selector de varias — ver la crítica de diseño: mostrar 3 opciones acá
 * reintroduce una micro-decisión justo donde se buscaba eliminarlas, y ese
 * es el trabajo de Explorar, no del hero. Reutiliza el mismo lenguaje
 * visual del diagrama de digitación grande (silueta de línea + llaves).
 */
export function HomeHeroDemo() {
  const t = useTranslations("home");
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const tocar = async () => {
    if (playing) return;
    setPlaying(true);
    setError(false);
    try {
      const ctx = getAudioContext();
      const buffer = await loadAudioBuffer(NOTA_DEMO.audio);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => setPlaying(false);
      source.start();
    } catch {
      setPlaying(false);
      setError(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative aspect-[2/5] w-36 sm:w-44">
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          <path
            d="M 46 4 L 42 10 L 40 60 Q 40 80 55 88 Q 68 94 66 82 Q 64 72 52 70 L 44 62 L 46 4 Z"
            className="fill-white/5 stroke-white/15"
            strokeWidth={0.6}
          />
          {SAX_KEYS.map((key) => {
            const active = SOL_FINGERING.has(key.id);
            return (
              <motion.circle
                key={key.id}
                cx={key.x}
                cy={key.y}
                r={key.group === "thumb" ? 4 : key.group === "main" ? 3.6 : 2.6}
                className={active ? "fill-brass-400" : "fill-white/10 stroke-white/15"}
                animate={playing && active ? { scale: [1, 1.25, 1] } : { scale: 1 }}
                transition={playing ? { duration: 0.7, repeat: Infinity, ease: "easeInOut" } : SPRING_SNAPPY}
              />
            );
          })}
        </svg>
      </div>

      <button
        type="button"
        onClick={tocar}
        disabled={playing}
        className="flex items-center gap-2 rounded-full bg-brass-500 px-5 py-3 text-sm font-medium text-[#14120f] transition-transform hover:scale-105 active:scale-95 disabled:opacity-70"
      >
        <Play size={16} />
        {t("demoTocarSol", { nombre: NOTA_DEMO.sharpEs ?? NOTA_DEMO.nameEs })}
      </button>

      {error && <p className="text-sm text-[#fb7185]">{t("errorAudio")}</p>}
    </div>
  );
}
