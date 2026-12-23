/**
 * Treść publicznych artykułów bazy wiedzy. Pola tekstowe (p, ul, ol, callout,
 * odpowiedzi FAQ) mogą zawierać linki w postaci [tekst](adres) — patrz
 * lib/rich-text.ts.
 */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface ArticleSection {
  /** Kotwica sekcji i pozycja spisu treści; unikalna w obrębie artykułu. */
  id: string;
  heading: string;
  blocks: ArticleBlock[];
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  /** Fragment adresu: /baza-wiedzy/<slug>. Tylko a-z, 0-9 i myślniki. */
  slug: string;
  title: string;
  /** Meta description — 100–160 znaków. */
  description: string;
  /** Zajawka na liście artykułów i na stronie głównej. */
  excerpt: string;
  /** YYYY-MM-DD */
  datePublished: string;
  /** YYYY-MM-DD — data ostatniej merytorycznej zmiany treści. */
  dateModified: string;
  sections: ArticleSection[];
  faq: ArticleFaq[];
  sources: ArticleSource[];
  /** Slugi powiązanych artykułów („Zobacz także”). */
  related: string[];
}
