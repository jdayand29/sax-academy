import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HideOnRoutes } from "@/components/chrome-gate";
import { AnalyticsInit } from "@/components/analytics-init";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://sax-academy.example.com";

const OG_LOCALE: Record<string, string> = {
  es: "es_ES",
  en: "en_US",
  pt: "pt_BR",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("siteTitle"),
      template: "%s — Sax Academy",
    },
    description: t("siteDescription"),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `${siteUrl}/${l}`])
      ),
    },
    openGraph: {
      title: t("siteTitle"),
      description: t("ogDescription"),
      url: `${siteUrl}/${locale}`,
      siteName: "Sax Academy",
      locale: OG_LOCALE[locale] ?? "es_ES",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Sax Academy",
      description: t("twitterDescription"),
    },
    /** Beta privada: nada debería indexarse todavía — ni buscadores ni
     * vistas previas de links compartidos por error. Sacar esto es el
     * primer paso del día que el producto pase a lanzamiento público. */
    robots: { index: false, follow: false },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const [layoutT, seoT] = await Promise.all([
    getTranslations({ locale, namespace: "layout" }),
    getTranslations({ locale, namespace: "seo" }),
  ]);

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
        inLanguage: locale,
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/${locale}/escalas?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Course",
        name: seoT("siteTitle"),
        description: seoT("courseDescription"),
        provider: {
          "@type": "Organization",
          name: "Sax Academy",
          sameAs: siteUrl,
        },
      },
    ],
  };

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Script
          id="jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsInit />
        <NextIntlClientProvider>
          <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brass-500 focus:px-4 focus:py-2 focus:text-[#14120f]"
            >
              {layoutT("skipToContent")}
            </a>
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <HideOnRoutes routes={["/onboarding"]}>
              <SiteFooter />
            </HideOnRoutes>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
