import type { Metadata } from "next";
import { Tuner } from "@/components/tuner";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Afinador en tiempo real",
  description:
    "Afinador de saxofón en tiempo real usando el micrófono: detecta la nota, si está alta o baja, y cuántos cents faltan para afinar.",
};

export default function AfinadorPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-medium text-accent">Herramienta</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Afinador
          </h1>
          <p className="mt-4 text-lg text-muted">
            Activa el micrófono y toca una nota sostenida. Verás en tiempo
            real si está afinada, alta o baja, y por cuántos cents.
          </p>
        </div>

        <RevealSection className="mt-14">
          <Tuner />
        </RevealSection>

        <RevealSection className="mx-auto mt-14 max-w-xl text-center text-sm text-muted">
          <p>
            El navegador te pedirá permiso para usar el micrófono. El audio
            se procesa localmente en tu dispositivo: nunca se graba ni se
            envía a ningún servidor.
          </p>
        </RevealSection>
      </div>
    </div>
  );
}
