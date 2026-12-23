import type { Article } from "./types";

/**
 * Podstawa prawna zweryfikowana z oficjalnym tekstem aktu (Dz.U. 2026 poz.
 * 1579): § 304 ust. 1–3 (PV), § 312 ust. 1–4 (BESS), § 394 (przepisy
 * przejściowe). Przy zmianie przepisów zaktualizuj treść ORAZ dateModified.
 */
export const pwpFotowoltaikaMagazynEnergii: Article = {
  slug: "pwp-fotowoltaika-magazyn-energii",
  title: "PWP a fotowoltaika i magazyn energii (BESS): wymagania",
  description:
    "Jak PWP współpracuje z wyłącznikiem awaryjnym instalacji PV i magazynu energii BESS według warunków technicznych obowiązujących od 1 grudnia 2026 r.",
  excerpt:
    "Nowe warunki techniczne wymagają rozwiązań, które pozwalają ratownikom wyłączyć spod napięcia instalację PV i magazyn energii — i powiązać je z uruchomieniem PWP.",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  sections: [
    {
      id: "dlaczego-pv-i-bess",
      heading: "Dlaczego PV i magazyn energii wchodzą w temat PWP",
      blocks: [
        {
          type: "p",
          text: "Odcięcie zasilania z sieci nie wyłącza źródeł, które wytwarzają lub magazynują energię w samym budynku. Dlatego warunki techniczne wymagają rozwiązań, które pozwalają ekipom ratowniczym wyłączyć spod napięcia instalację fotowoltaiczną i magazyn energii BESS — i powiązują je z działaniem [przeciwpożarowego wyłącznika prądu](/baza-wiedzy/przeciwpozarowy-wylacznik-pradu-pwp).",
        },
        {
          type: "p",
          text: "Wymagania zawiera rozporządzenie Ministra Finansów i Gospodarki z 20 listopada 2026 r. (Dz.U. 2026 poz. 1579), które weszło w życie 1 grudnia 2026 r.",
        },
      ],
    },
    {
      id: "wylacznik-awaryjny-pv",
      heading: "Instalacja fotowoltaiczna — wyłącznik awaryjny PV (§ 304)",
      blocks: [
        {
          type: "p",
          text: "W budynku, w którym jednym ze źródeł energii elektrycznej jest instalacja fotowoltaiczna, stosuje się rozwiązanie umożliwiające ekipom ratowniczym obniżenie napięcia w przewodach po stronie prądu stałego, prowadzonych poza strefą zainstalowania modułów, do poziomu poniżej 30 V w czasie nie dłuższym niż 30 s (w sposób trwale utrzymujący ten poziom podczas działań gaśniczych) albo odłączenie napięcia w przewodach prądu stałego prowadzonych wewnątrz budynku, przy użyciu aparatów łączeniowych zgodnych z odpowiednią Polską Normą. Przepis nazywa to wyłącznikiem awaryjnym PV (§ 304 ust. 1).",
        },
        {
          type: "p",
          text: "Urządzenie uruchamiające wyłącznik awaryjny PV lokalizuje się w miejscu projektowanego dostępu dla ekip ratowniczych, wykonuje w sposób uniemożliwiający przypadkowe użycie i oznakowuje znakiem informującym o jego przeznaczeniu (§ 304 ust. 2).",
        },
        {
          type: "p",
          text: "W budynku wyposażonym w przeciwpożarowy wyłącznik prądu jego uruchomienie ma powodować zadziałanie wyłącznika awaryjnego PV (§ 304 ust. 3).",
        },
      ],
    },
    {
      id: "wylacznik-awaryjny-bess",
      heading: "Magazyn energii — wyłącznik awaryjny BESS (§ 312)",
      blocks: [
        {
          type: "p",
          text: "W budynku, w którym jednym ze źródeł energii elektrycznej jest magazyn energii BESS, stosuje się rozwiązanie umożliwiające ekipom ratowniczym wyłączenie spod napięcia wszystkich obwodów wejściowych i wyjściowych magazynu, z wyjątkiem obwodów, w których napięcie nie przekracza 12 V w przypadku prądu przemiennego oraz 30 V w przypadku prądu stałego. Przepis nazywa to wyłącznikiem awaryjnym BESS (§ 312 ust. 1).",
        },
        {
          type: "p",
          text: "Urządzenie uruchamiające wyłącznik awaryjny BESS lokalizuje się w miejscu projektowanego dostępu dla ekip ratowniczych, wykonuje w sposób uniemożliwiający przypadkowe użycie i oznakowuje (§ 312 ust. 2). W budynku wyposażonym w PWP jego uruchomienie ma powodować zadziałanie wyłącznika awaryjnego BESS (§ 312 ust. 3).",
        },
        {
          type: "p",
          text: "Dla magazynu zainstalowanego w lokalu mieszkalnym w budynku wielorodzinnym, niewyposażonym w PWP, przepis dopuszcza zlokalizowanie urządzenia uruchamiającego przed wejściem do tego lokalu (§ 312 ust. 2). Lokal z magazynem BESS oznakowuje się odpowiednim znakiem bezpieczeństwa (§ 312 ust. 4).",
        },
      ],
    },
    {
      id: "co-dla-projektu",
      heading: "Co to oznacza dla projektu",
      blocks: [
        {
          type: "p",
          text: "Przepisy opisują wymagany efekt, a nie gotowy schemat. W praktyce projektant powinien uwzględnić:",
        },
        {
          type: "ul",
          items: [
            "sterowanie PWP zaprojektowane tak, aby jedno uruchomienie obejmowało również wyłączniki awaryjne PV i BESS,",
            "łączne zaplanowanie lokalizacji wszystkich urządzeń uruchamiających w miejscu projektowanego dostępu dla ekip ratowniczych,",
            "schemat i opis działania, które jednoznacznie pokazują, co pozostaje pod napięciem po zadziałaniu PWP (np. oświetlenie awaryjne) oraz jak układ zachowa się przy agregacie lub SZR.",
          ],
        },
        {
          type: "p",
          text: "Te elementy najlepiej opisać w dokumentacji przed [uzgodnieniem z rzeczoznawcą](/baza-wiedzy/uzgodnienie-pwp-z-rzeczoznawca). Jeśli planujesz PWP dla obiektu z PV lub magazynem energii, [wyceń swój PWP w konfiguratorze](/#konfigurator).",
        },
        {
          type: "callout",
          title: "Przepisy przejściowe",
          text: "Dla zamierzeń budowlanych, w których przed 1 grudnia 2026 r. złożono wniosek o pozwolenie na budowę, wydano pozwolenie albo dokonano zgłoszenia, stosuje się co do zasady przepisy dotychczasowe (§ 394 ust. 1), chyba że inwestor złoży wniosek o stosowanie nowych przepisów (§ 394 ust. 2).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Czy instalacja PV wymaga osobnego wyłącznika, skoro w budynku jest PWP?",
      answer:
        "Tak. Wyłącznik awaryjny PV (§ 304) to osobne rozwiązanie wymagane w budynku z instalacją fotowoltaiczną. Jeżeli budynek ma PWP, jego uruchomienie ma dodatkowo powodować zadziałanie wyłącznika awaryjnego PV.",
    },
    {
      question: "Czy PWP wyłącza magazyn energii?",
      answer:
        "W budynku wyposażonym w PWP jego uruchomienie ma powodować zadziałanie wyłącznika awaryjnego BESS, który wyłącza spod napięcia obwody wejściowe i wyjściowe magazynu, z wyjątkiem obwodów niskiego napięcia wskazanych w § 312 ust. 1.",
    },
    {
      question: "Od kiedy obowiązują te wymagania?",
      answer:
        "Rozporządzenie weszło w życie 1 grudnia 2026 r. Dla zamierzeń budowlanych objętych § 394 stosuje się co do zasady przepisy dotychczasowe, chyba że inwestor złoży wniosek o stosowanie nowych.",
    },
  ],
  sources: [
    {
      label:
        "Rozporządzenie Ministra Finansów i Gospodarki z dnia 20 listopada 2026 r. w sprawie warunków technicznych, jakim powinny odpowiadać budynki i ich usytuowanie, oraz warunków technicznych użytkowania budynków mieszkalnych (Dz.U. 2026 poz. 1579)",
      url: "https://api.sejm.gov.pl/eli/acts/DU/2026/1579/text.pdf",
    },
  ],
  related: ["przeciwpozarowy-wylacznik-pradu-pwp", "uzgodnienie-pwp-z-rzeczoznawca"],
};
