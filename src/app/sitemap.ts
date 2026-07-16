import type { MetadataRoute } from "next";
import { NOTES } from "@/content/notes-data";
import { SCALE_TYPES } from "@/content/scales-data";
import { routing } from "@/i18n/routing";

const SITE_URL = "https://sax-academy.example.com";

const STATIC_PATHS = [
  "",
  "/escalas",
  "/notas",
  "/teoria",
  "/acordes",
  "/afinador",
  "/metronomo",
  "/progreso",
];

function languageAlternates(path: string) {
  return Object.fromEntries(
    routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of STATIC_PATHS) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates: { languages: languageAlternates(path) },
      });
    }

    for (const note of NOTES) {
      entries.push({
        url: `${SITE_URL}/${locale}/notas/${note.slug}`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.6,
        alternates: { languages: languageAlternates(`/notas/${note.slug}`) },
      });
    }

    for (const scale of SCALE_TYPES) {
      entries.push({
        url: `${SITE_URL}/${locale}/escalas/${scale.slug}`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.6,
        alternates: { languages: languageAlternates(`/escalas/${scale.slug}`) },
      });
    }
  }

  return entries;
}
