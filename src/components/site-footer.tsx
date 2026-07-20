import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations();

  const columns = [
    {
      title: t("footer.aprender"),
      links: [
        { href: "/aprender", label: t("footer.camino") },
        { href: "/aprender/practica", label: t("footer.practicaHoy") },
        { href: "/canciones", label: t("nav.canciones") },
        { href: "/progreso", label: t("nav.progreso") },
      ],
    },
    {
      title: t("nav.explorar"),
      links: [
        { href: "/notas", label: t("nav.notas") },
        { href: "/escalas", label: t("nav.escalas") },
        { href: "/acordes", label: t("nav.acordes") },
        { href: "/teoria", label: t("nav.teoria") },
      ],
    },
    {
      title: t("footer.herramientas"),
      links: [
        { href: "/afinador", label: t("nav.afinador") },
        { href: "/metronomo", label: t("nav.metronomo") },
      ],
    },
  ];

  return (
    <footer className="border-t border-border/60 bg-surface-muted/40">
      <div className="container-page grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-500 text-[#14120f]">
              ♪
            </span>
            Sax Academy
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {t("footer.description")}
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-border/60 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Sax Academy. {t("footer.rights")}</p>
        <p>{t("footer.audioCourtesy")}</p>
      </div>
    </footer>
  );
}
