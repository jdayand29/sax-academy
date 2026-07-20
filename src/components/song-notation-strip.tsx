import type { CancionNota } from "@/content/songs-data";
import { getNoteBySlug } from "@/content/notes-data";
import { cn } from "@/lib/utils";

/** Duración en segundos → tamaño del chip: una forma simple y accesible de
 * comunicar ritmo sin exigir lectura de partitura real, apropiada para
 * quien recién está aprendiendo sus primeras notas (ver song-audio.ts). */
const TAMANOS: Record<string, string> = {
  "0.5": "h-10 w-10 text-xs",
  "1": "h-12 w-12 text-sm",
  "1.5": "h-14 w-14 text-base",
};

export function SongNotationStrip({ secuencia }: { secuencia: CancionNota[] }) {
  return (
    <div className="flex flex-wrap items-end gap-2.5">
      {secuencia.map((paso, i) => {
        const nota = getNoteBySlug(paso.notaSlug);
        if (!nota) return null;
        const nombre = nota.sharpEs ?? nota.nameEs;
        return (
          <span
            key={i}
            className={cn(
              "flex shrink-0 items-center justify-center rounded-full border-2 border-brass-500/40 bg-brass-500/10 font-semibold text-accent",
              TAMANOS[String(paso.duracion)] ?? TAMANOS["1"]
            )}
          >
            {nombre}
          </span>
        );
      })}
    </div>
  );
}
