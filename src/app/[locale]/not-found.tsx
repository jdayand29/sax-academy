import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button";

/**
 * Antes de esto no existía ningún not-found.tsx en toda la app: cualquier
 * URL inválida (un slug de lección mal escrito, un link viejo, un typo)
 * caía en la página 404 genérica de Next.js — sin marca, sin idioma, sin
 * forma de volver.
 *
 * Server Component a propósito: "not-found.js no acepta props" (ni
 * siquiera el locale), pero next-intl resuelve el locale de la request
 * actual sin necesitar el param (ver src/i18n/request.ts, usa
 * `requestLocale` interno). Una primera versión de este archivo era
 * "use client" por las dudas, y eso hacía que React se quejara en consola
 * de un <script> (el JSON-LD del layout) renderizándose en una pasada de
 * cliente — evitable quedándose en el servidor.
 */
export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="section-py flex min-h-[60vh] items-center">
      <div className="container-page flex flex-col items-center gap-4 text-center">
        <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t("title")}</h1>
        <p className="max-w-sm text-muted">{t("description")}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            {t("ctaInicio")}
          </ButtonLink>
          <ButtonLink href="/aprender" variant="secondary" size="lg">
            {t("ctaAprender")}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
