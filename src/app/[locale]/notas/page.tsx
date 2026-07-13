import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NOTES } from "@/lib/notes-data";
import { NoteCard } from "@/components/note-card";
import { RevealSection } from "@/components/reveal-section";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "notesIndex" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

export default async function NotasIndexPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("notesIndex");

  return (
    <div className="py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-accent">{t("eyebrow")}</span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted">{t("subtitle")}</p>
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
