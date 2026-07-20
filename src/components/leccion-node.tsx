import { Check, Lock, Music, Music4, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { LeccionTipo } from "@/content/lesson-types";
import { cn } from "@/lib/utils";

const ICONS: Record<LeccionTipo, typeof Music> = {
  nota: Music,
  escala: Sparkles,
  cancion: Music4,
};

/** Zigzag estilo Duolingo: alterna la posición horizontal del nodo respecto
 * a la línea central del camino. */
const OFFSETS = ["translate-x-0", "translate-x-16", "translate-x-0", "-translate-x-16"];

export type LeccionNodeEstado = "completada" | "siguiente" | "disponible" | "bloqueada";

export function LeccionNode({
  slug,
  tipo,
  objetivo,
  estado,
  index,
}: {
  slug: string;
  tipo: LeccionTipo;
  objetivo: string;
  estado: LeccionNodeEstado;
  index: number;
}) {
  const Icon = ICONS[tipo];
  const offset = OFFSETS[index % OFFSETS.length];

  const circulo = (
    <span
      className={cn(
        "relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2",
        estado === "completada" && "border-brass-500 bg-brass-500 text-[#14120f]",
        estado === "siguiente" && "border-brass-500 bg-brass-500/15 text-accent",
        estado === "disponible" && "border-border bg-surface text-foreground",
        estado === "bloqueada" && "border-border bg-surface-muted text-muted opacity-60"
      )}
    >
      {estado === "siguiente" && (
        <span className="pointer-events-none absolute inset-0 rounded-full bg-brass-500/30 animate-ping" />
      )}
      {estado === "bloqueada" ? <Lock size={20} /> : <Icon size={22} />}
      {estado === "completada" && (
        <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-background text-brass-500 ring-2 ring-surface">
          <Check size={13} />
        </span>
      )}
    </span>
  );

  if (estado === "bloqueada") {
    return (
      <div className={cn("z-10 flex flex-col items-center gap-2", offset)}>
        {circulo}
        <span className="max-w-[7rem] text-center text-xs text-muted">{objetivo}</span>
      </div>
    );
  }

  return (
    <Link
      href={`/aprender/${slug}`}
      className={cn("z-10 flex flex-col items-center gap-2 transition-transform hover:-translate-y-1", offset)}
    >
      {circulo}
      <span className="max-w-[7rem] text-center text-xs font-medium">{objetivo}</span>
    </Link>
  );
}
