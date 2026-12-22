import { siteConfig } from "./site-config";

export type PageChangeFrequency = "daily" | "weekly" | "monthly" | "yearly";

export interface SitePage {
  /** Ścieżka względna, zawsze zaczyna się od "/". */
  path: string;
  title: string;
  description: string;
  /**
   * Data (YYYY-MM-DD) ostatniej REALNEJ zmiany treści tej strony. Aktualizuj
   * ją przy edycji treści — sitemap nie może udawać świeżości (Google
   * ignoruje lastmod, który zmienia się przy każdym buildzie).
   */
  lastModified: string;
  changeFrequency: PageChangeFrequency;
  priority: number;
  /** false = strona z noindex; nie trafia do sitemap.xml ani llms.txt. */
  indexable: boolean;
}

/**
 * Jedno źródło prawdy o publicznych podstronach. Korzystają z niego
 * sitemap.xml, llms.txt i testy spójności SEO. Nowa podstrona (np. artykuł
 * bazy wiedzy) = nowy wpis tutaj.
 */
export const sitePages: SitePage[] = [
  {
    path: "/",
    title: siteConfig.tagline,
    description: siteConfig.description,
    lastModified: "2026-07-27",
    changeFrequency: "monthly",
    priority: 1,
    indexable: true,
  },
  {
    path: "/polityka-prywatnosci",
    title: "Polityka prywatności",
    description: `Zasady przetwarzania danych osobowych przez ${siteConfig.name}.`,
    lastModified: "2026-07-26",
    changeFrequency: "yearly",
    priority: 0.3,
    // Strona ma meta robots noindex — nie wolno jej wystawiać w sitemap.xml.
    indexable: false,
  },
];

export const indexablePages: SitePage[] = sitePages.filter((page) => page.indexable);
