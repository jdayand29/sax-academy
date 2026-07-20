import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { obtenerMapaDeAprendizaje, type UnidadEstado } from "@/lib/progress/queries";
import { UNITS } from "@/content/units-data";
import type { AppLocale } from "@/i18n/routing";
import { LeccionNode, type LeccionNodeEstado } from "@/components/leccion-node";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";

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

            /** Una unidad bloqueada no tiene nada clicable adentro — mostrar
             * las N lecciones en zigzag completo solo repite "candado" N
             * veces y convierte el camino en una pared de círculos grises.
             * Una fila compacta alcanza para comunicar "esto viene después". */
            if (estado === "bloqueada") {
              return (
                <RevealSection key={unidad.slug}>
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-surface-muted/40 px-6 py-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-muted text-muted">
                        <Lock size={16} />
                      </span>
                      <div>
                        <h2 className="text-base font-semibold text-muted">
                          {unidad.nombre[l] ?? unidad.nombre.es}
                        </h2>
                        <p className="text-sm text-muted/70">
                          {t("leccionesConteo", { count: unidad.lecciones.length })}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-muted">
                      {t("estadoUnidad.bloqueada")}
                    </span>
                  </div>
                </RevealSection>
              );
            }

            return (
              <RevealSection key={unidad.slug}>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">
                      {unidad.nombre[l] ?? unidad.nombre.es}
                    </h2>
                    <p className="text-sm text-muted">
                      {t("progresoLecciones", {
                        completadas: completadasEnUnidad,
                        total: unidad.lecciones.length,
                      })}
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-brass-500/15 px-3 py-1 text-xs font-medium text-accent">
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
