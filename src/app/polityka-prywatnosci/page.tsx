import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import { sitePages } from "@/lib/site-pages";

const page = sitePages.find((p) => p.path === "/polityka-prywatnosci")!;

export const metadata: Metadata = buildPageMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
  noindex: !page.indexable,
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-ink py-28 text-paper">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold uppercase text-paper">Polityka prywatności</h1>
        <p className="mt-4 rounded-md border border-alarm/40 bg-alarm/10 px-4 py-3 text-sm text-mist">
          Szablon roboczy — przed publikacją strony treść powinna zostać zweryfikowana przez
          prawnika lub inspektora ochrony danych i uzupełniona o dane realnego administratora.
        </p>

        <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-mist">
          <section>
            <h2 className="font-display text-lg font-semibold uppercase text-paper">1. Administrator danych</h2>
            <p className="mt-2">
              Administratorem danych osobowych jest {siteConfig.company.legalName}, NIP:{" "}
              {siteConfig.company.nip}, z siedzibą: {siteConfig.contact.address}.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold uppercase text-paper">2. Zakres i cel przetwarzania</h2>
            <p className="mt-2">
              Dane przekazane w formularzu kontaktowym i konfiguratorze wyceny (imię i nazwisko,
              dane firmy, dane kontaktowe, informacje o obiekcie i zakresie zapytania) przetwarzane
              są w celu przygotowania odpowiedzi na zapytanie oraz ewentualnej oferty.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold uppercase text-paper">3. Podstawa prawna</h2>
            <p className="mt-2">
              Podstawą przetwarzania jest zgoda osoby, której dane dotyczą (art. 6 ust. 1 lit. a
              RODO) oraz podjęcie działań przed zawarciem umowy, na żądanie osoby, której dane
              dotyczą (art. 6 ust. 1 lit. b RODO).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold uppercase text-paper">4. Okres przechowywania</h2>
            <p className="mt-2">
              Dane przechowywane są przez okres niezbędny do obsługi zapytania oraz, w razie
              nawiązania współpracy, przez okres wynikający z przepisów prawa.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold uppercase text-paper">5. Prawa osoby, której dane dotyczą</h2>
            <p className="mt-2">
              Przysługuje Ci prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia
              przetwarzania, przenoszenia oraz wniesienia sprzeciwu, a także prawo wniesienia
              skargi do Prezesa Urzędu Ochrony Danych Osobowych.
            </p>
          </section>

          <section id="cookies" className="scroll-mt-24">
            <h2 className="font-display text-lg font-semibold uppercase text-paper">6. Pliki cookies</h2>
            <p className="mt-2">
              Strona może korzystać z plików cookies w celach analitycznych i statystycznych po
              wdrożeniu docelowych narzędzi analitycznych (np. Google Analytics 4). Szczegóły
              zostaną uzupełnione po ich konfiguracji.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold uppercase text-paper">7. Kontakt</h2>
            <p className="mt-2">
              W sprawach dotyczących ochrony danych osobowych skontaktuj się pod adresem:{" "}
              {siteConfig.contact.email}.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
