import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { NOTES } from "@/content/notes-data";
import { SCALE_TYPES } from "@/content/scales-data";
import { NoteCard } from "@/components/note-card";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";
import { CardLink } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "escalasPage" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

const NATURAL_NOTES = [
  { es: "Do", en: "C" },
  { es: "Re", en: "D" },
  { es: "Mi", en: "E" },
  { es: "Fa", en: "F" },
  { es: "Sol", en: "G" },
  { es: "La", en: "A" },
  { es: "Si", en: "B" },
];

const ACCIDENTALS = NOTES.filter((n) => n.isSharp);

export default async function EscalasPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as AppLocale;
  const t = await getTranslations("escalasPage");
  const tDiff = await getTranslations("difficulty");

  return (
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <RevealSection
          className="mt-14 overflow-x-auto rounded-2xl border border-border"
          tabIndex={0}
          role="group"
          aria-label={t("title")}
        >
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60 text-xs uppercase tracking-wide text-muted">
                <th className="px-6 py-4 font-medium">{t("colEspanol")}</th>
                <th className="px-6 py-4 font-medium">{t("colIngles")}</th>
              </tr>
            </thead>
            <tbody>
              {NATURAL_NOTES.map((n) => (
                <tr key={n.en} className="border-b border-border last:border-0 hover:bg-surface-muted/40">
                  <td className="px-6 py-4 text-base font-medium">{n.es}</td>
                  <td className="px-6 py-4 font-mono text-muted">{n.en}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </RevealSection>

        <RevealSection className="mt-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            {t("accidentalsTitle")}
          </h2>
          <p
            className="mt-3 max-w-2xl text-muted"
            dangerouslySetInnerHTML={{ __html: t.raw("accidentalsDesc") }}
          />

          <div
            className="mt-8 overflow-x-auto rounded-2xl border border-border"
            tabIndex={0}
            role="group"
            aria-label={t("accidentalsTitle")}
          >
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60 text-xs uppercase tracking-wide text-muted">
                  <th className="px-6 py-4 font-medium">{t("colSostenidoEs")}</th>
                  <th className="px-6 py-4 font-medium">{t("colSostenidoEn")}</th>
                  <th className="px-6 py-4 font-medium">{t("colBemolEs")}</th>
                  <th className="px-6 py-4 font-medium">{t("colBemolEn")}</th>
                </tr>
              </thead>
              <tbody>
                {ACCIDENTALS.map((n) => (
                  <tr key={n.id} className="border-b border-border last:border-0 hover:bg-surface-muted/40">
                    <td className="px-6 py-4 font-medium">{n.sharpEs}</td>
                    <td className="px-6 py-4 font-mono text-muted">{n.sharpEn}</td>
                    <td className="px-6 py-4 font-medium">{n.flatEs}</td>
                    <td className="px-6 py-4 font-mono text-muted">{n.flatEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealSection>

        <RevealSection className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            {t("scaleTypesTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("scaleTypesDesc")}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SCALE_TYPES.map((scale) => (
              <CardLink key={scale.slug} href={`/escalas/${scale.slug}`} className="flex flex-col">
                <span className="text-xs font-medium uppercase tracking-wide text-accent">
                  {tDiff(scale.difficulty)}
                </span>
                <h3 className="mt-3 text-lg font-semibold">
                  {scale.name[l] ?? scale.name.es}
                </h3>
                <p className="text-sm text-muted">{scale.nameEn}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {scale.description[l] ?? scale.description.es}
                </p>
                <span className="mt-4 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  {t("verEscala")}
                </span>
              </CardLink>
            ))}
          </div>
        </RevealSection>

        <RevealSection className="mt-20">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              {t("allNotesTitle")}
            </h2>
            <span className="text-sm text-muted">
              {t("fichasDisponibles", { count: NOTES.length })}
            </span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {NOTES.map((note, i) => (
              <NoteCard key={note.id} note={note} index={i} />
            ))}
          </div>
        </RevealSection>
      </div>
    </div>
  );
}
