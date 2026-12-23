import type { Article } from "./types";
import { przeciwpozarowyWylacznikPradu } from "./przeciwpozarowy-wylacznik-pradu-pwp";
import { pwpFotowoltaikaMagazynEnergii } from "./pwp-fotowoltaika-magazyn-energii";
import { uzgodnieniePwpZRzeczoznawca } from "./uzgodnienie-pwp-z-rzeczoznawca";

export type { Article } from "./types";

/** Kolejność = kolejność na liście i na stronie głównej (artykuł filarowy pierwszy). */
export const articles: Article[] = [
  przeciwpozarowyWylacznikPradu,
  pwpFotowoltaikaMagazynEnergii,
  uzgodnieniePwpZRzeczoznawca,
];

export const KNOWLEDGE_BASE_PATH = "/baza-wiedzy";
export const KNOWLEDGE_BASE_TITLE = "Baza wiedzy o przeciwpożarowych wyłącznikach prądu (PWP)";
export const KNOWLEDGE_BASE_DESCRIPTION =
  "Opracowania oparte na przepisach: kiedy wymagany jest PWP, jak go projektować i uzgadniać z rzeczoznawcą oraz jak powiązać z PV i magazynem energii.";

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function articlePath(article: Pick<Article, "slug">): string {
  return `${KNOWLEDGE_BASE_PATH}/${article.slug}`;
}

/** Przybliżony czas czytania (200 słów/min), minimum 1 minuta. */
export function readingTimeMinutes(article: Article): number {
  const text = article.sections
    .flatMap((section) => section.blocks)
    .map((block) => {
      if (block.type === "p") return block.text;
      if (block.type === "callout") return `${block.title} ${block.text}`;
      return block.items.join(" ");
    })
    .join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
