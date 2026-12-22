import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/seo";
import { indexablePages } from "@/lib/site-pages";
import { services } from "@/data/services";

// Treść zależy wyłącznie od danych w repozytorium — generujemy ją raz przy buildzie.
export const dynamic = "force-static";

/**
 * /llms.txt — zwięzły, czytelny dla modeli językowych opis serwisu (format
 * llmstxt.org). To tani dodatek, nie gwarantowany czynnik rankingowy: żadna
 * duża wyszukiwarka AI oficjalnie nie potwierdziła jego użycia. Ważniejsze
 * dla cytowalności jest indeksowalne, dobrze ustrukturyzowane HTML-em
 * zaplecze treści. Plik zawiera wyłącznie fakty z site-config i danych usług.
 */
export function GET() {
  const { contact, company } = siteConfig;

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Marka ${siteConfig.name} należy do firmy ${company.legalName}`,
    "",
    "Zakres działalności: projekt, produkcja, montaż i uruchomienie " +
      "przeciwpożarowych wyłączników prądu (PWP), także w formule dopuszczenia jednostkowego.",
    "",
    "## Strony",
    "",
    ...indexablePages.map((page) => `- [${page.title}](${absoluteUrl(page.path)}): ${page.description}`),
    "",
    "## Zakres usług",
    "",
    ...services.map((service) => `- ${service.title}: ${service.description}`),
    "",
    "## Firma i kontakt",
    "",
    `- Nazwa prawna: ${company.legalName}`,
    `- NIP: ${company.nip}, REGON: ${company.regon}, KRS: ${company.krs}`,
    `- Adres: ${contact.address}`,
    `- Telefon: ${contact.phone}`,
    `- E-mail: ${contact.email}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
