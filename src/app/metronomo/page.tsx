import type { Metadata } from "next";
import { Metronome } from "@/components/metronome";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Metrónomo profesional",
  description:
    "Metrónomo profesional para saxofón: de 40 a 240 BPM, tap tempo, acento en el primer tiempo y todos los compases habituales.",
};

export default function MetronomoPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-medium text-accent">Herramienta</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Metrónomo
          </h1>
          <p className="mt-4 text-lg text-muted">
            Timing preciso a nivel de sample con Web Audio API — sin retrasos
            ni desajustes, incluso con el navegador ocupado.
          </p>
        </div>

        <RevealSection className="mt-14">
          <Metronome />
        </RevealSection>
      </div>
    </div>
  );
}
