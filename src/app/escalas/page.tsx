import type { Metadata } from "next";
import Link from "next/link";
import { NOTES } from "@/lib/notes-data";
import { SCALE_TYPES } from "@/lib/scales-data";
import { NoteCard } from "@/components/note-card";
import { RevealSection } from "@/components/reveal-section";

const DIFFICULTY_LABEL = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
} as const;

export const metadata: Metadata = {
  title: "Escalas y equivalencia de notas",
  description:
    "Tabla de equivalencia entre notas en español e inglés, sostenidos y bemoles, con acceso directo a la ficha de digitación de cada nota.",
};

const NATURAL_NOTES = [
  { es: "Do", en: "C" },
  { es: "Re", en: "D" },
  { es: "Mi", en: "E" },
  { es: "Fa", en: "F" },
  { es: "Sol", en: "G" },
  { es: "La", en: "A" },
  { es: "Si", en: "B" },
];

const ACCIDENTALS = NOTES.filter((n) => n.isSharp);

export default function EscalasPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">Escalas</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Equivalencia de notas
          </h1>
          <p className="mt-4 text-lg text-muted">
            El mismo sonido, dos idiomas. Aprende a moverte entre la notación
            en español (Do, Re, Mi…) y la anglosajona (C, D, E…) usada en
            partituras, apps y bandas internacionales.
          </p>
        </div>

        <RevealSection className="mt-14 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60 text-xs uppercase tracking-wide text-muted">
                <th className="px-6 py-4 font-medium">Español</th>
                <th className="px-6 py-4 font-medium">Inglés</th>
              </tr>
            </thead>
            <tbody>
              {NATURAL_NOTES.map((n) => (
                <tr key={n.en} className="border-b border-border last:border-0 hover:bg-surface-muted/40">
                  <td className="px-6 py-4 text-base font-medium">{n.es}</td>
                  <td className="px-6 py-4 font-mono text-muted">{n.en}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </RevealSection>

        <RevealSection className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            Sostenidos (♯) y bemoles (♭)
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Un sostenido (♯) sube una nota medio tono; un bemol (♭) la baja
            medio tono. Muchas veces dos nombres distintos suenan
            exactamente igual — se llaman <strong>enarmónicos</strong>. Por
            ejemplo, Do# y Reb son la misma tecla en el saxofón.
          </p>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60 text-xs uppercase tracking-wide text-muted">
                  <th className="px-6 py-4 font-medium">Sostenido (ES)</th>
                  <th className="px-6 py-4 font-medium">Sostenido (EN)</th>
                  <th className="px-6 py-4 font-medium">Bemol (ES)</th>
                  <th className="px-6 py-4 font-medium">Bemol (EN)</th>
                </tr>
              </thead>
              <tbody>
                {ACCIDENTALS.map((n) => (
                  <tr key={n.id} className="border-b border-border last:border-0 hover:bg-surface-muted/40">
                    <td className="px-6 py-4 font-medium">{n.sharpEs}</td>
                    <td className="px-6 py-4 font-mono text-muted">{n.sharpEn}</td>
                    <td className="px-6 py-4 font-medium">{n.flatEs}</td>
                    <td className="px-6 py-4 font-mono text-muted">{n.flatEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>

        <RevealSection className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            Tipos de escala
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Cada escala con su notación, audio real de saxofón reproducido
            nota a nota, digitación y ejercicios progresivos.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCALE_TYPES.map((scale) => (
              <Link
                key={scale.slug}
                href={`/escalas/${scale.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brass-400"
              >
                <span className="text-xs font-medium uppercase tracking-wide text-accent">
                  {DIFFICULTY_LABEL[scale.difficulty]}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{scale.nameEs}</h3>
                <p className="text-sm text-muted">{scale.nameEn}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {scale.description}
                </p>
                <span className="mt-4 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  Ver escala →
                </span>
              </Link>
            ))}
          </div>
        </RevealSection>

        <RevealSection className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              Todas las notas
            </h2>
            <span className="text-sm text-muted">{NOTES.length} fichas disponibles</span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {NOTES.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} />
            ))}
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
