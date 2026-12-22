import { siteConfig } from "./site-config";
import { absoluteUrl } from "./seo";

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
