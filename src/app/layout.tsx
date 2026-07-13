import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://sax-academy.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sax Academy — Aprende Saxofón de forma visual e interactiva",
    template: "%s — Sax Academy",
  },
  description:
    "La plataforma más completa para aprender saxofón desde cero: escalas, digitaciones, afinador en tiempo real, metrónomo profesional y ejercicios guiados.",
  keywords: [
    "aprender saxofón",
    "digitación saxofón",
    "escalas saxofón",
    "afinador saxofón",
    "metrónomo",
    "teoría musical",
  ],
  openGraph: {
    title: "Sax Academy — Aprende Saxofón de forma visual e interactiva",
    description:
      "Escalas, digitaciones, afinador, metrónomo y ejercicios guiados para aprender saxofón desde cero.",
    url: siteUrl,
    siteName: "Sax Academy",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sax Academy",
    description: "Aprende saxofón de forma visual e interactiva.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Sax Academy",
      url: siteUrl,
      logo: `${siteUrl}/opengraph-image`,
    },
    {
      "@type": "WebSite",
      name: "Sax Academy",
      url: siteUrl,
      inLanguage: "es",
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/escalas?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Course",
      name: "Sax Academy — Curso de saxofón desde cero",
      description:
        "Curso interactivo para aprender saxofón: notas, digitaciones, escalas, acordes, teoría musical, afinador y metrónomo.",
      provider: {
        "@type": "Organization",
        name: "Sax Academy",
        sameAs: siteUrl,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brass-500 focus:px-4 focus:py-2 focus:text-[#14120f]"
          >
            Saltar al contenido principal
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
