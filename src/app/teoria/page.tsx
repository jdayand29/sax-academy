import type { Metadata } from "next";
import { VexStaff } from "@/components/vex-staff";
import { VexTieExample } from "@/components/vex-tie-example";
import { RevealSection } from "@/components/reveal-section";

export const metadata: Metadata = {
  title: "Lectura musical",
  description:
    "Pentagrama, clave de sol, silencios, compases, ligaduras, alteraciones e intervalos explicados con notación musical interactiva.",
};

const INTERVALS = [
  { name: "Segunda mayor", notes: "C4/q, D4/q", semitones: 2 },
  { name: "Tercera mayor", notes: "C4/q, E4/q", semitones: 4 },
  { name: "Quinta justa", notes: "C4/q, G4/q", semitones: 7 },
  { name: "Octava", notes: "C4/q, C5/q", semitones: 12 },
];

function TheoryCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 md:p-8">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      <div className="mt-6 overflow-x-auto">{children}</div>
    </div>
  );
}

export default function TeoriaPage() {
  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">Teoría</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Lectura musical
          </h1>
          <p className="mt-4 text-lg text-muted">
            Los fundamentos para leer una partitura: el pentagrama, la clave
            de sol, silencios, compases, ligaduras, alteraciones e
            intervalos — con notación real generada en el navegador.
          </p>
        </div>

        <RevealSection className="mt-14 grid gap-6 md:grid-cols-2">
          <TheoryCard
            title="El pentagrama y la clave de sol"
            description="Cinco líneas y cuatro espacios sobre los que se escriben las notas. La clave de sol fija que la segunda línea corresponde a Sol4, y a partir de ahí se ordenan todas las demás."
          >
            <VexStaff notes="C4/q, E4/q, G4/q, C5/q" time="4/4" />
          </TheoryCard>

          <TheoryCard
            title="Compases"
            description="El compás indica cuántos tiempos hay en cada medida y qué figura vale un tiempo. Aquí los más comunes en el repertorio de saxofón."
          >
            <div className="grid grid-cols-2 gap-2">
              <VexStaff notes="C4/q, D4/q" time="2/4" width={200} height={130} />
              <VexStaff notes="C4/q, D4/q, E4/q" time="3/4" width={200} height={130} />
              <VexStaff notes="C4/q, D4/q, E4/q, F4/q" time="4/4" width={200} height={130} />
              <VexStaff
                notes="C4/8, D4/8, E4/8, F4/8, G4/8, A4/8"
                time="6/8"
                width={200}
                height={130}
              />
            </div>
          </TheoryCard>

          <TheoryCard
            title="Silencios"
            description="Un silencio indica cuánto tiempo debes dejar de sonar. Su duración funciona igual que las notas: redonda, blanca, negra y corchea."
          >
            <div className="grid grid-cols-2 gap-2">
              <VexStaff notes="B4/1/r" time="4/4" width={200} height={130} />
              <VexStaff notes="B4/h/r, C4/h" time="4/4" width={200} height={130} />
              <VexStaff
                notes="C4/q, B4/q/r, D4/q, B4/q/r"
                time="4/4"
                width={200}
                height={130}
              />
              <VexStaff
                notes="C4/8, B4/8/r, D4/8, B4/8/r, E4/8, B4/8/r, F4/8, B4/8/r"
                time="4/4"
                width={200}
                height={130}
              />
            </div>
          </TheoryCard>

          <TheoryCard
            title="Alteraciones"
            description="El sostenido (♯) sube medio tono, el bemol (♭) baja medio tono y el becuadro (♮) cancela una alteración anterior."
          >
            <VexStaff notes="C4/q, C#4/q, D4/q, Db4/q" time="4/4" />
          </TheoryCard>

          <TheoryCard
            title="Ligaduras"
            description="Una ligadura de prolongación une dos notas de la misma altura y suma sus duraciones: aquí una blanca ligada a una negra suena como una nota de tres tiempos."
          >
            <VexTieExample />
          </TheoryCard>

          <TheoryCard
            title="Intervalos"
            description="La distancia entre dos notas, medida en semitonos. Reconocerlos de oído es clave para afinar y para improvisar."
          >
            <div className="grid grid-cols-2 gap-4">
              {INTERVALS.map((interval) => (
                <div key={interval.name}>
                  <VexStaff notes={interval.notes} time="2/4" width={200} height={130} />
                  <p className="mt-1 text-center text-xs text-muted">
                    {interval.name} · {interval.semitones} semitonos
                  </p>
                </div>
              ))}
            </div>
          </TheoryCard>
        </RevealSection>
      </div>
    </div>
  );
}
