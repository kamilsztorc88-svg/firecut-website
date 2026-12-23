import type { Article } from "./types";

/**
 * Podstawa prawna zweryfikowana z oficjalnym tekstem aktu (Dz.U. 2026 poz.
 * 1579): § 187 ust. 1 pkt 6 i ust. 3–6, § 224, § 304 ust. 3, § 312 ust. 3,
 * § 394, § 395. Przy zmianie przepisów zaktualizuj treść ORAZ dateModified.
 */
export const przeciwpozarowyWylacznikPradu: Article = {
  slug: "przeciwpozarowy-wylacznik-pradu-pwp",
  title: "Przeciwpożarowy wyłącznik prądu PWP: kiedy jest wymagany",
  description:
    "Kiedy prawo wymaga przeciwpożarowego wyłącznika prądu (PWP), gdzie go montować i które obwody odcina — według przepisów obowiązujących od 1 grudnia 2026 r.",
  excerpt:
    "Czym jest PWP, w jakich budynkach wymaga go rozporządzenie o warunkach technicznych, które obwody odcina i jak powiązać go z agregatem, fotowoltaiką i magazynem energii.",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  sections: [
    {
      id: "czym-jest-pwp",
      heading: "Czym jest przeciwpożarowy wyłącznik prądu",
      blocks: [
        {
          type: "p",
          text: "Przeciwpożarowy wyłącznik prądu (PWP, potocznie także wyłącznik PPOŻ) to rozwiązanie w instalacji elektrycznej budynku, które pozwala w razie pożaru odciąć dopływ prądu do obwodów obiektu. Ogranicza to ryzyko porażenia osób prowadzących działania ratownicze i pozwala bezpieczniej prowadzić akcję gaśniczą.",
        },
        {
          type: "p",
          text: "To zwykle nie jest pojedynczy przycisk, tylko układ. Rozporządzenie rozróżnia dwa elementy: urządzenie uruchamiające (to, czym posługują się ratownicy) oraz urządzenie wykonawcze (aparat, który faktycznie rozłącza obwody). Łączy je sterowanie, a całość musi pasować do układu zasilania konkretnego obiektu.",
        },
        {
          type: "p",
          text: "PWP nie wykrywa pożaru i go nie gasi. Jego zadaniem jest wyłącznie ograniczenie zagrożenia elektrycznego, dlatego nie zastępuje systemów sygnalizacji pożarowej ani instalacji gaśniczych.",
        },
      ],
    },
    {
      id: "kiedy-wymagany",
      heading: "Kiedy przepisy wymagają PWP",
      blocks: [
        {
          type: "p",
          text: "Podstawą jest rozporządzenie Ministra Finansów i Gospodarki z 20 listopada 2026 r. w sprawie warunków technicznych, jakim powinny odpowiadać budynki i ich usytuowanie, oraz warunków technicznych użytkowania budynków mieszkalnych (Dz.U. 2026 poz. 1579). PWP wymienia ono w § 187 ust. 1 pkt 6 wśród rozwiązań stosowanych w instalacji elektrycznej, a warunki jego stosowania określa § 187 ust. 3–6.",
        },
        {
          type: "p",
          text: "Zgodnie z § 187 ust. 3 PWP stosuje się w strefie pożarowej o kubaturze brutto przekraczającej 1000 m³ albo zawierającej strefę zagrożenia wybuchem. Wymóg nie dotyczy budynków, o których mowa w § 224 — należą do nich m.in. budynki mieszkalne jednorodzinne i rekreacji indywidualnej do trzech kondygnacji nadziemnych, usytuowane jako jeden budynek na jednej działce budowlanej. Pełną listę wyjątków zawiera sam § 224.",
        },
        {
          type: "p",
          text: "Przepisy dopuszczają zastosowanie jednego wyłącznika dla wielu stref pożarowych. O tym, czy i ile wyłączników potrzeba w danym obiekcie, rozstrzyga projekt — dlatego zakres PWP ustala się już na etapie [uzgodnienia z rzeczoznawcą](/baza-wiedzy/uzgodnienie-pwp-z-rzeczoznawca).",
        },
        {
          type: "callout",
          title: "Przepisy przejściowe",
          text: "Nowe rozporządzenie weszło w życie 1 grudnia 2026 r. Dla zamierzeń budowlanych, w których przed tą datą złożono wniosek o pozwolenie na budowę, wydano pozwolenie albo dokonano zgłoszenia, stosuje się co do zasady przepisy dotychczasowe (§ 394 ust. 1). Inwestor może jednak złożyć wniosek o stosowanie nowych przepisów (§ 394 ust. 2). Zawsze sprawdź, które przepisy dotyczą Twojej inwestycji.",
        },
      ],
    },
    {
      id: "ktore-obwody",
      heading: "Które obwody odcina PWP",
      blocks: [
        {
          type: "p",
          text: "PWP odcina dopływ prądu do wszystkich obwodów z wyjątkiem tych, które zasilają instalacje i urządzenia, których funkcjonowanie jest niezbędne podczas pożaru (§ 187 ust. 3). Przepis nie zawiera zamkniętej listy takich obwodów — ustala je projektant na podstawie scenariusza pożarowego i układu zasilania obiektu.",
        },
        {
          type: "p",
          text: "Mogą to być na przykład urządzenia przeciwpożarowe, takie jak pompy pożarowe, wentylatory oddymiające czy oświetlenie awaryjne. Zawsze jednak decyduje projekt i jego uzgodnienie, a nie ogólna reguła.",
        },
      ],
    },
    {
      id: "gdzie-montowac",
      heading: "Gdzie montuje się PWP",
      blocks: [
        {
          type: "ul",
          items: [
            "Urządzenie wykonawcze, czyli aparat rozłączający obwody, umieszcza się w złączu kablowym albo przy wejściu kabli zasilających do budynku lub do strefy pożarowej (§ 187 ust. 4).",
            "Urządzenie uruchamiające lokalizuje się w miejscu projektowanego dostępu dla ekip ratowniczych, przy wejściu do budynku oraz strefy pożarowej — zależnie od potrzeb działań ratowniczych — i odpowiednio oznakowuje (§ 187 ust. 5).",
          ],
        },
        {
          type: "p",
          text: "W praktyce oznacza to, że miejsce przycisku warto planować z myślą o tym, którędy faktycznie wejdą ratownicy, a nie wyłącznie o wygodzie obsługi na co dzień.",
        },
      ],
    },
    {
      id: "agregat-szr",
      heading: "PWP a agregat i drugie źródło zasilania",
      blocks: [
        {
          type: "p",
          text: "Odcięcie dopływu prądu przez PWP nie może powodować samoczynnego załączenia drugiego źródła energii elektrycznej, w tym zespołu prądotwórczego. Wyjątkiem jest źródło zasilające oświetlenie awaryjne, jeżeli występuje w budynku (§ 187 ust. 6).",
        },
        {
          type: "p",
          text: "W praktyce układ samoczynnego załączania rezerwy (SZR) i agregat trzeba zaprojektować razem z PWP, tak aby zadziałanie wyłącznika nie skutkowało automatycznym podaniem napięcia z innego źródła. To jeden z elementów, które warto mieć jednoznacznie opisane w dokumentacji przed uzgodnieniem.",
        },
      ],
    },
    {
      id: "pv-bess",
      heading: "PWP a fotowoltaika i magazyny energii",
      blocks: [
        {
          type: "p",
          text: "W budynku wyposażonym w PWP jego uruchomienie ma powodować także zadziałanie wyłącznika awaryjnego instalacji fotowoltaicznej (§ 304 ust. 3) oraz wyłącznika awaryjnego magazynu energii BESS (§ 312 ust. 3). Szczegóły opisujemy w osobnym artykule: [PWP a fotowoltaika i magazyn energii](/baza-wiedzy/pwp-fotowoltaika-magazyn-energii).",
        },
      ],
    },
    {
      id: "dobor",
      heading: "Od czego zależy dobór rozwiązania",
      blocks: [
        {
          type: "p",
          text: "Dobór PWP zaczyna się od układu zasilania, a nie od samego przycisku. Znaczenie mają m.in. prąd znamionowy zasilania, rodzaj rozłącznika lub wyłącznika głównego w rozdzielnicy, liczba miejsc uruchamiania, wymagana sygnalizacja oraz to, czy rozwiązanie ma opierać się na urządzeniu z dokumentacją CNBOP, czy ma powstać w formule dopuszczenia jednostkowego.",
        },
        {
          type: "p",
          text: "Planujesz PWP dla nowego lub modernizowanego obiektu? [Wyceń swój PWP w konfiguratorze](/#konfigurator) albo prześlij dokumentację do analizy.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Czy PWP jest wymagany w domu jednorodzinnym?",
      answer:
        "Wymóg z § 187 ust. 3 nie dotyczy budynków, o których mowa w § 224, w tym m.in. budynków mieszkalnych jednorodzinnych do trzech kondygnacji nadziemnych, usytuowanych jako jeden budynek na jednej działce budowlanej. To, czy konkretny budynek mieści się w wyjątku, ocenia projektant.",
    },
    {
      question: "Od jakiej kubatury wymagany jest PWP?",
      answer:
        "Przepis dotyczy strefy pożarowej o kubaturze brutto przekraczającej 1000 m³ albo zawierającej strefę zagrożenia wybuchem, z wyłączeniem budynków, o których mowa w § 224.",
    },
    {
      question: "Czy PWP wyłącza wszystkie obwody w budynku?",
      answer:
        "Nie. PWP odcina wszystkie obwody z wyjątkiem tych zasilających instalacje i urządzenia, których funkcjonowanie jest niezbędne podczas pożaru. Listę takich obwodów ustala projekt.",
    },
    {
      question: "Czy jeden PWP może obsługiwać kilka stref pożarowych?",
      answer: "Tak, przepisy dopuszczają stosowanie jednego wyłącznika dla wielu stref pożarowych (§ 187 ust. 3).",
    },
    {
      question: "Czy PWP może uruchomić agregat prądotwórczy?",
      answer:
        "Nie samoczynnie. Odcięcie prądu przez PWP nie może powodować samoczynnego załączenia drugiego źródła energii, w tym zespołu prądotwórczego, z wyjątkiem źródła zasilającego oświetlenie awaryjne (§ 187 ust. 6).",
    },
  ],
  sources: [
    {
      label:
        "Rozporządzenie Ministra Finansów i Gospodarki z dnia 20 listopada 2026 r. w sprawie warunków technicznych, jakim powinny odpowiadać budynki i ich usytuowanie, oraz warunków technicznych użytkowania budynków mieszkalnych (Dz.U. 2026 poz. 1579)",
      url: "https://api.sejm.gov.pl/eli/acts/DU/2026/1579/text.pdf",
    },
  ],
  related: ["pwp-fotowoltaika-magazyn-energii", "uzgodnienie-pwp-z-rzeczoznawca"],
};
