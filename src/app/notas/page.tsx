import type { Metadata } from "next";
import { NOTES } from "@/lib/notes-data";
import { NoteCard } from "@/components/note-card";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Notas del saxofón",
  description:
    "Explora cada nota del saxofón con su digitación, audio real, frecuencia y consejos para principiantes.",
};

export default function NotasIndexPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">Notas</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Empieza por una nota
          </h1>
          <p className="mt-4 text-lg text-muted">
            Do a Do, la octava completa. Cada ficha incluye digitación
            interactiva, audio real de saxofón y ejercicios guiados.
          </p>
        </div>

        <RevealSection className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {NOTES.map((note, i) => (
            <NoteCard key={note.id} note={note} index={i} />
          ))}
        </RevealSection>
      </div>
    </div>
  );
}
