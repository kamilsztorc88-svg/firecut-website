import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { indexablePages } from "@/lib/site-pages";

/**
 * Tylko strony indeksowalne i z REALNĄ datą ostatniej zmiany treści (patrz
 * lib/site-pages.ts). Strony noindex nie mogą być w sitemap — Search Console
 * zgłasza to jako błąd „Przesłany adres URL jest oznaczony jako noindex”.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePages.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
