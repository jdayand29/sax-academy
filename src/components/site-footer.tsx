import Link from "next/link";

const COLUMNS = [
  {
    title: "Aprender",
    links: [
      { href: "/notas", label: "Notas" },
      { href: "/escalas", label: "Escalas" },
      { href: "/teoria", label: "Lectura musical" },
      { href: "/acordes", label: "Acordes" },
    ],
  },
  {
    title: "Herramientas",
    links: [
      { href: "/afinador", label: "Afinador" },
      { href: "/metronomo", label: "Metrónomo" },
      { href: "/progreso", label: "Mi progreso" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-surface-muted/40">
      <div className="container-page grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-[15px] font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brass-500 text-[#14120f]">
              ♪
            </span>
            Sax Academy
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Aprende saxofón desde cero con una experiencia visual, interactiva
            y guiada por escalas, ejercicios y sonido real de saxofón.
          </p>
        </div>

        {COLUMNS.map((col) => (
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
        <p>© {new Date().getFullYear()} Sax Academy. Todos los derechos reservados.</p>
        <p>Samples de saxofón cortesía de University of Iowa Electronic Music Studios.</p>
      </div>
    </footer>
  );
}
