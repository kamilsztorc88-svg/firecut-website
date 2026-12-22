import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Wszyscy crawlerzy (Google, Bing oraz boty wyszukiwarek AI i asystentów:
 * OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot itd.) mają
 * pełny dostęp do treści — celem jest bycie cytowanym jako źródło. Blokujemy
 * wyłącznie endpointy API, które nie zawierają treści stron.
 *
 * UWAGA: jeśli kiedyś włączysz proxy Cloudflare (pomarańczowa chmurka) dla
 * firecut.pl, Cloudflare może dopisać do robots.txt własne reguły blokujące
 * boty trenujące modele AI („Block training in robots.txt”). Sprawdź wtedy
 * wynik pod /robots.txt i zdecyduj świadomie.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
