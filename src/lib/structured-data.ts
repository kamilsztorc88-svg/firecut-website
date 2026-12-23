import { siteConfig } from "./site-config";
import { absoluteUrl, defaultOgImage } from "./seo";
import { stripLinks } from "./rich-text";
import {
  KNOWLEDGE_BASE_PATH,
  KNOWLEDGE_BASE_TITLE,
  articlePath,
  type Article,
} from "@/content/articles";

const base = siteConfig.url.replace(/\/+$/, "");
export const ORGANIZATION_ID = `${base}/#organization`;
export const WEBSITE_ID = `${base}/#website`;

/** Linki społecznościowe, które nadal są placeholderami w site-config, nie trafiają do `sameAs`. */
const isRealUrl = (value: string) => /^https?:\/\//.test(value);

const telephone = `+${siteConfig.contact.phoneHref.replace(/^tel:\+?/, "")}`;
const taxId = siteConfig.company.nip.replace(/\D/g, "");

const sameAs = Object.values(siteConfig.social).filter(isRealUrl);

export const organizationJsonLd = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: siteConfig.name,
  legalName: siteConfig.company.legalName,
  url: base,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/brand/logo-dark-horizontal.png"),
    width: 1536,
    height: 1024,
  },
  description: siteConfig.description,
  email: siteConfig.contact.email,
  telephone,
  taxID: taxId,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.streetAddress,
    postalCode: siteConfig.contact.postalCode,
    addressLocality: siteConfig.contact.city,
    addressCountry: "PL",
  },
  areaServed: { "@type": "Country", name: "Polska" },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone,
      email: siteConfig.contact.email,
      availableLanguage: "pl",
      areaServed: "PL",
    },
  ],
  // Pusta tablica sameAs nic nie wnosi — dodajemy pole dopiero z realnym profilem.
  ...(sameAs.length > 0 ? { sameAs } : {}),
};

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: base,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "pl-PL",
  publisher: { "@id": ORGANIZATION_ID },
};

export const siteJsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [organizationJsonLd, websiteJsonLd],
};

/**
 * Serializacja JSON-LD do osadzenia w <script>. Zamienia "<" na sekwencję
 * unicode, żeby treść nie mogła przedwcześnie zamknąć znacznika </script>.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: stripLinks(entry.answer) },
    })),
  };
}

export function articleJsonLd(article: Article) {
  const url = absoluteUrl(articlePath(article));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    inLanguage: "pl-PL",
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [absoluteUrl(defaultOgImage.url)],
    isPartOf: { "@id": WEBSITE_ID },
    // Autor i wydawca podani wprost (nie tylko przez @id), bo Google oczekuje
    // nazwy autora w samym obiekcie Article.
    author: { "@type": "Organization", "@id": ORGANIZATION_ID, name: siteConfig.name, url: base },
    publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: siteConfig.name, url: base },
    citation: article.sources.map((source) => source.url),
  };
}

export function knowledgeBaseJsonLd(list: Article[], description: string) {
  const url = absoluteUrl(KNOWLEDGE_BASE_PATH);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: KNOWLEDGE_BASE_TITLE,
    description,
    url,
    inLanguage: "pl-PL",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: list.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(articlePath(article)),
        name: article.title,
      })),
    },
  };
}
