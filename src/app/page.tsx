import Link from "next/link";
import { Ear, Music4, Timer, TrendingUp } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { NoteCard } from "@/components/note-card";
import { ButtonLink } from "@/components/ui/button";
import { NOTES } from "@/lib/notes-data";
import { RevealSection } from "@/components/reveal-section";

const FEATURES = [
  {
    icon: Music4,
    title: "Notas y digitaciones",
    description:
      "Cada nota con su digitación exacta, equivalencia en español e inglés, y audio real de saxofón.",
    href: "/notas",
  },
  {
    icon: Ear,
    title: "Afinador en tiempo real",
    description:
      "Usa el micrófono para ver si tu nota está alta, baja o afinada, con precisión en cents.",
    href: "/afinador",
  },
  {
    icon: Timer,
    title: "Metrónomo profesional",
    description:
      "De 40 a 240 BPM, con tap tempo, acentos y todos los compases habituales.",
    href: "/metronomo",
  },
  {
    icon: TrendingUp,
    title: "Progreso y racha",
    description:
      "Sigue tu nivel, XP, lecciones completadas y tiempo practicado en un perfil personal.",
    href: "/progreso",
  },
];

export default function HomePage() {
  const previewNotes = NOTES.slice(2, 8);

  return (
    <>
      <HeroSection />

      <RevealSection className="container-page py-24 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Todo lo que necesitas para empezar bien
          </h2>
          <p className="mt-4 text-muted">
            Una plataforma pensada como una app de Apple, con la profundidad
            pedagógica de un método profesional de saxofón.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-brass-400"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass-500/10 text-accent">
                <feature.icon size={20} />
              </div>
              <h3 className="mt-5 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </RevealSection>

      <RevealSection className="border-y border-border bg-surface-muted/40 py-24 md:py-32">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Explora las notas
              </h2>
              <p className="mt-3 max-w-lg text-muted">
                Cada nota tiene su ficha completa: digitación, audio, video,
                frecuencia y consejos para lograr un sonido limpio.
              </p>
            </div>
            <ButtonLink href="/escalas" variant="secondary" size="md">
              Ver todas las notas y escalas
            </ButtonLink>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {previewNotes.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} />
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection className="container-page py-24 text-center md:py-32">
        <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
          Tu primer sonido limpio está a un clic de distancia
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Empieza con Sol, La y Si — las tres primeras notas de casi cualquier
          método de saxofón.
        </p>
        <div className="mt-8">
          <ButtonLink href="/notas/sol" size="lg">
            Empezar con Sol
          </ButtonLink>
        </div>
      </RevealSection>
    </>
  );
}
