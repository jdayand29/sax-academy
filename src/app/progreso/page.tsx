import type { Metadata } from "next";
import { ProgressDashboard } from "@/components/progress-dashboard";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Mi progreso",
  description: "Tu nivel, XP, racha y tiempo practicado en Sax Academy.",
};

export default function ProgresoPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-sm font-medium text-accent">Perfil</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Mi progreso
          </h1>
        </div>

        <RevealSection className="mt-14">
          <ProgressDashboard />
        </RevealSection>
      </div>
    </div>
  );
}
