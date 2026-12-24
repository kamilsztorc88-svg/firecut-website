import type { Metadata } from "next";
import { siteConfig } from "./site-config";

/**
 * Pełny, bezwzględny URL strony w domenie kanonicznej (siteConfig.url).
 * Strona główna zwracana jest bez końcowego slasha — tak jak w sitemap.xml
 * i og:url, żeby wszystkie sygnały wskazywały dokładnie ten sam adres.
 */
export function absoluteUrl(path = "/"): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  if (path === "" || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const defaultOgImage = {
  // Karta 1200x630 na ciemnym tle: białe logo z przezroczystością znikało na jasnych podglądach.
  url: "/brand/og-fire-cut.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — logo`,
};

// Bez `as const` na całości: typy Next.js wymagają modyfikowalnej tablicy `images`.
export const defaultOpenGraph = {
  type: "website" as const,
  locale: siteConfig.locale,
  siteName: siteConfig.name,
  images: [defaultOgImage],
};

interface PageMetadataInput {
  /** Ścieżka względna strony, np. "/" albo "/baza-wiedzy/pwp". */
  path: string;
  /** Pomiń, by użyć domyślnego tytułu serwisu (strona główna). */
  title?: string;
  description?: string;
  noindex?: boolean;
  /** Podaj dla artykułów — og:type zmieni się na "article" z datami publikacji. */
  article?: { publishedTime: string; modifiedTime: string };
}

/**
 * Metadane pojedynczej strony z jej WŁASNYM canonical i og:url.
 *
 * Dlaczego nie ustawiamy canonical w root layout: Next.js dziedziczy
 * `alternates.canonical` do każdej podstrony, więc każda z nich wskazywałaby
 * na stronę główną i Google mogłoby pominąć je w indeksie. Każda strona musi
 * wołać ten helper ze swoją ścieżką.
 */
export function buildPageMetadata({
  path,
  title,
  description,
  noindex = false,
  article,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.tagline;
  const socialDescription = description ?? siteConfig.description;

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    alternates: { canonical: url },
    openGraph: {
      ...defaultOpenGraph,
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
          }
        : {}),
      url,
      title: socialTitle,
      description: socialDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [defaultOgImage.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
