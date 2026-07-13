import type { MetadataRoute } from "next";
import { NOTES } from "@/lib/notes-data";
import { SCALE_TYPES } from "@/lib/scales-data";

const SITE_URL = "https://sax-academy.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/escalas",
    "/notas",
    "/teoria",
    "/acordes",
    "/afinador",
    "/metronomo",
    "/progreso",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const noteRoutes = NOTES.map((note) => ({
    url: `${SITE_URL}/notas/${note.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const scaleRoutes = SCALE_TYPES.map((scale) => ({
    url: `${SITE_URL}/escalas/${scale.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...noteRoutes, ...scaleRoutes];
}
