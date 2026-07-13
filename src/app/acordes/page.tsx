import type { Metadata } from "next";
import { ChordGrid } from "@/components/chord-card";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Acordes y arpegios",
  description:
    "Teoría de acordes para saxofón: tríadas, séptimas, intervalos y cómo aplicarlos como arpegios al improvisar.",
};

export default function AcordesPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">Acordes</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Acordes y arpegios
          </h1>
          <p className="mt-4 text-lg text-muted">
            El saxofón es un instrumento monofónico: no puedes tocar varias
            notas a la vez. Pero entender cómo se construyen los acordes te
            permite tocar sus notas en secuencia — el <strong>arpegio</strong> —
            algo esencial para improvisar sobre una progresión armónica.
          </p>
        </div>

        <RevealSection className="mt-14 rounded-2xl border border-border bg-surface p-6 md:p-8">
          <h2 className="font-semibold">¿Cómo se construye un acorde?</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Se apilan intervalos de tercera sobre una nota fundamental. Una
            tríada usa fundamental + tercera + quinta; un acorde de séptima
            añade una tercera más encima. Cambiar si esas terceras son
            mayores o menores es lo que define el color del acorde: mayor,
            menor, aumentado, disminuido, etc.
          </p>
        </RevealSection>

        <RevealSection className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">
            Tipos de acorde
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Cada tarjeta muestra el acorde en bloque y luego desglosado como
            arpegio — pulsa reproducir para escucharlo con audio real de
            saxofón, nota a nota.
          </p>
          <div className="mt-8">
            <ChordGrid />
          </div>
        </RevealSection>

        <RevealSection className="mt-16 rounded-2xl border border-border bg-surface p-6 md:p-8">
          <h2 className="font-semibold">Aplicación en el saxofón</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Cuando improvisas sobre una progresión de acordes, tocar las
            notas del arpegio correspondiente (fundamental, tercera, quinta
            y séptima) casi siempre &ldquo;funciona&rdquo; armónicamente. Es el primer
            recurso melódico que enseñan los métodos de improvisación de
            jazz, antes de pasar a escalas y alteraciones más avanzadas.
          </p>
        </RevealSection>
      </div>
    </div>
  );
}
