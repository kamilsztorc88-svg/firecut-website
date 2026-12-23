import { siteConfig } from "./site-config";
import {
  KNOWLEDGE_BASE_DESCRIPTION,
  KNOWLEDGE_BASE_PATH,
  KNOWLEDGE_BASE_TITLE,
  articlePath,
  articles,
} from "@/content/articles";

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

const latest = (dates: string[]) => [...dates].sort().at(-1) ?? "2026-12-23";

/**
 * Jedno źródło prawdy o publicznych podstronach. Korzystają z niego
 * sitemap.xml, llms.txt i testy spójności SEO. Artykuły bazy wiedzy dopisują
 * się tu automatycznie z src/content/articles — ich data modyfikacji to
 * `dateModified` artykułu.
 */
export const sitePages: SitePage[] = [
  {
    path: "/",
    title: siteConfig.tagline,
    description: siteConfig.description,
    // Strona główna linkuje do bazy wiedzy, więc zmienia się razem z nią.
    lastModified: latest(["2026-07-27", ...articles.map((a) => a.dateModified)]),
    changeFrequency: "monthly",
    priority: 1,
    indexable: true,
  },
  {
    path: KNOWLEDGE_BASE_PATH,
    title: KNOWLEDGE_BASE_TITLE,
    description: KNOWLEDGE_BASE_DESCRIPTION,
    lastModified: latest(articles.map((a) => a.dateModified)),
    changeFrequency: "weekly",
    priority: 0.9,
    indexable: true,
  },
  ...articles.map(
    (article): SitePage => ({
      path: articlePath(article),
      title: article.title,
      description: article.description,
      lastModified: article.dateModified,
      changeFrequency: "monthly",
      priority: 0.8,
      indexable: true,
    }),
  ),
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
