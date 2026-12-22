export const siteConfig = {
  name: "FIRE CUT",
  tagline: "Przeciwpożarowy wyłącznik prądu PWP — projekt, produkcja i uruchomienie",
  description:
    "Projekt, produkcja i uruchomienie certyfikowanych wyłączników PWP — zestawy z dokumentacją CNBOP, dopuszczenie jednostkowe, uzgodnienie z rzeczoznawcą.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://firecut.pl",
  locale: "pl_PL",
  contact: {
    phone: "513 963 448",
    phoneHref: "tel:+48513963448",
    email: "biuro@bauenergy.pl",
    emailHref: "mailto:biuro@bauenergy.pl",
    address: "ul. Mieczysława Karłowicza 13/5, 40-145 Katowice",
    // Pola składowe adresu — dla danych strukturalnych (schema.org PostalAddress).
    streetAddress: "ul. Mieczysława Karłowicza 13/5",
    postalCode: "40-145",
    city: "Katowice",
  },
  company: {
    legalName: "BAU ENERGY Sp. z o.o.",
    nip: "878-180-06-03",
    regon: "363901615",
    krs: "0000605909",
  },
  social: {
    linkedin: "[link LinkedIn — uzupełnij]",
    youtube: "[link YouTube — uzupełnij]",
  },
} as const;

export type SiteConfig = typeof siteConfig;
