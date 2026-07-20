import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { obtenerMapaDeAprendizaje, type UnidadEstado } from "@/lib/progress/queries";
import { UNITS } from "@/content/units-data";
import type { AppLocale } from "@/i18n/routing";
import { LeccionNode, type LeccionNodeEstado } from "@/components/leccion-node";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aprenderPage" });
  return { title: t("title") };
}

export default async function AprenderPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations("aprenderPage");

  const mapa = await obtenerMapaDeAprendizaje();

  /** Visitante sin sesión todavía (p. ej. entra directo a /aprender sin
   * pasar por onboarding): mismo estado inicial que tendría cualquier
   * usuario nuevo — primera unidad activa, el resto bloqueadas, nada
   * completado. Deja explorar el camino completo sin exigir login. */
  const unidades =
    mapa ??
    UNITS.map((unidad, i) => ({
      unidad,
      estado: (i === 0 ? "activa" : "bloqueada") as UnidadEstado,
      leccionesCompletadas: new Set<string>(),
    }));

  /** Precomputado fuera del JSX: el primer nodo pendiente de la única
   * unidad "activa" es "siguiente", el resto de esa unidad "disponible". */
  const nodoEstados = new Map<string, LeccionNodeEstado>();
  let siguienteAsignado = false;
  for (const { unidad, estado, leccionesCompletadas } of unidades) {
    for (const leccion of unidad.lecciones) {
      const completada = leccionesCompletadas.has(leccion.slug);
      let nodoEstado: LeccionNodeEstado;
      if (estado === "bloqueada") {
        nodoEstado = "bloqueada";
      } else if (completada) {
        nodoEstado = "completada";
      } else if (!siguienteAsignado) {
        nodoEstado = "siguiente";
        siguienteAsignado = true;
      } else {
        nodoEstado = "disponible";
      }
      nodoEstados.set(leccion.slug, nodoEstado);
    }
  }

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} align="center" />

        <div className="mx-auto mt-16 flex max-w-md flex-col gap-16">
          {unidades.map(({ unidad, estado, leccionesCompletadas }) => {
            const completadasEnUnidad = unidad.lecciones.filter((les) =>
              leccionesCompletadas.has(les.slug)
            ).length;

            return (
              <RevealSection key={unidad.slug}>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                      {unidad.nombre[l] ?? unidad.nombre.es}
                    </h2>
                    <p className="text-sm text-muted">
                      {completadasEnUnidad}/{unidad.lecciones.length} {t("lecciones")}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                      estado === "bloqueada" ? "bg-surface-muted text-muted" : "bg-brass-500/15 text-accent"
                    )}
                  >
                    {estado === "bloqueada" && <Lock size={11} />}
                    {t(`estadoUnidad.${estado}`)}
                  </span>
                </div>

                <div className="relative flex flex-col items-center gap-10">
                  <div className="absolute bottom-8 left-1/2 top-8 -z-10 w-0.5 -translate-x-1/2 bg-border" />
                  {unidad.lecciones.map((leccion, i) => (
                    <LeccionNode
                      key={leccion.slug}
                      slug={leccion.slug}
                      tipo={leccion.tipo}
                      objetivo={leccion.objetivo[l] ?? leccion.objetivo.es}
                      estado={nodoEstados.get(leccion.slug)!}
                      index={i}
                    />
                  ))}
                </div>
              </RevealSection>
            );
          })}
        </div>
      </div>
    </div>
  );
}
