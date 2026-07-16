import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NOTES } from "@/content/notes-data";
import { NoteCard } from "@/components/note-card";
import { RevealSection } from "@/components/reveal-section";
import { PageHeader } from "@/components/ui/page-header";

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
    <div className="section-py">
      <div className="container-page">
        <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <RevealSection className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {NOTES.map((note, i) => (
            <NoteCard key={note.id} note={note} index={i} />
          ))}
        </RevealSection>
      </div>
    </div>
  );
}
