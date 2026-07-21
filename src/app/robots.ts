import type { MetadataRoute } from "next";

/**
 * Beta privada: bloquea todo el rastreo. El <meta name="robots"> por
 * página (ver layout.tsx) ya pide noindex, esto es la segunda capa para
 * que ni siquiera se gasten en pedir las páginas. Volver a "allow: /"
 * (y reinstaurar el sitemap) es parte del checklist de lanzamiento público.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
