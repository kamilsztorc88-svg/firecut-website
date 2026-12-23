import type { Article } from "./types";

/**
 * Podstawa prawna zweryfikowana: Dz.U. 2023 poz. 1563 (tytuł i status aktu
 * sprawdzone w API ELI Sejmu) oraz Dz.U. 2026 poz. 1579 (§ 187, § 304, § 312).
 * Artykuł celowo nie opisuje szczegółów formalnych uzgodnienia (wzór pieczęci,
 * karty), których nie weryfikowaliśmy — wskazuje akt, który je reguluje.
 */
export const uzgodnieniePwpZRzeczoznawca: Article = {
  slug: "uzgodnienie-pwp-z-rzeczoznawca",
  title: "Uzgodnienie PWP z rzeczoznawcą: jak to wygląda krok po kroku",
  description:
    "Na czym polega uzgodnienie projektu PWP z rzeczoznawcą do spraw zabezpieczeń przeciwpożarowych, jakie dane przygotować i co powinna zawierać dokumentacja.",
  excerpt:
    "Jak przebiega uzgodnienie rozwiązania PWP z rzeczoznawcą: jakie dane zebrać, jakie kroki przejść i które elementy dokumentacji wynikają wprost z przepisów.",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  sections: [
    {
      id: "czym-jest-uzgodnienie",
      heading: "Czym jest uzgodnienie z rzeczoznawcą",
      blocks: [
        {
          type: "p",
          text: "Rzeczoznawca do spraw zabezpieczeń przeciwpożarowych ocenia, czy rozwiązania projektowe są zgodne z wymaganiami ochrony przeciwpożarowej. Tryb uzgadniania określa rozporządzenie Ministra Spraw Wewnętrznych i Administracji z 5 sierpnia 2023 r. w sprawie uzgadniania projektu zagospodarowania działki lub terenu, projektu architektoniczno-budowlanego, projektu technicznego oraz projektu urządzenia przeciwpożarowego pod względem zgodności z wymaganiami ochrony przeciwpożarowej (Dz.U. 2023 poz. 1563).",
        },
        {
          type: "p",
          text: "[Przeciwpożarowy wyłącznik prądu](/baza-wiedzy/przeciwpozarowy-wylacznik-pradu-pwp) jest elementem instalacji elektrycznej obiektu (§ 187 ust. 1 pkt 6 warunków technicznych), dlatego jego rozwiązanie opisuje się w dokumentacji projektowej, która podlega takiemu uzgodnieniu. Które projekty i w jakim zakresie wymagają uzgodnienia w konkretnym przypadku, ustala projektant prowadzący.",
        },
      ],
    },
    {
      id: "co-przygotowac",
      heading: "Co przygotować przed uzgodnieniem",
      blocks: [
        {
          type: "ul",
          items: [
            "przeznaczenie i parametry obiektu, w tym kubaturę stref pożarowych i ewentualne strefy zagrożenia wybuchem,",
            "układ zasilania: źródła (sieć, agregat, SZR, fotowoltaika, magazyn energii), główną rozdzielnicę i prąd znamionowy,",
            "koncepcję PWP: które obwody są odcinane, a które muszą pozostać pod napięciem i dlaczego,",
            "lokalizację urządzenia wykonawczego i urządzenia uruchamiającego,",
            "schematy elektryczne i opis działania układu.",
          ],
        },
      ],
    },
    {
      id: "krok-po-kroku",
      heading: "Uzgodnienie krok po kroku",
      blocks: [
        {
          type: "ol",
          items: [
            "Zebranie danych wyjściowych o obiekcie i układzie zasilania.",
            "Ustalenie koncepcji PWP: zakres odcinanych obwodów, wyjątki i miejsca uruchamiania.",
            "Opracowanie projektu: schematy elektryczne, opis działania, zestawienie urządzeń.",
            "Konsultacje projektanta z rzeczoznawcą i omówienie przyjętych rozwiązań.",
            "Uwzględnienie uwag i naniesienie poprawek w dokumentacji.",
            "Potwierdzenie uzgodnienia przez rzeczoznawcę w formie przewidzianej przepisami.",
          ],
        },
      ],
    },
    {
      id: "na-co-zwrocic-uwage",
      heading: "Na co zwrócić uwagę w dokumentacji PWP",
      blocks: [
        {
          type: "p",
          text: "Poniższe elementy wynikają wprost z przepisów, więc warto, aby dokumentacja opisywała je jednoznacznie:",
        },
        {
          type: "ul",
          items: [
            "zakres odcinanych obwodów oraz obwody wyłączone z działania PWP (§ 187 ust. 3),",
            "położenie urządzenia wykonawczego (złącze kablowe lub wejście kabli do budynku albo strefy pożarowej) i uruchamiającego (miejsce dostępu ekip ratowniczych) wraz z oznakowaniem (§ 187 ust. 4–5),",
            "brak samoczynnego załączenia drugiego źródła zasilania, w tym agregatu — z wyjątkiem oświetlenia awaryjnego (§ 187 ust. 6),",
            "powiązanie PWP z wyłącznikami awaryjnymi PV i BESS, jeśli występują w budynku (§ 304 ust. 3, § 312 ust. 3) — zobacz [PWP a fotowoltaika i magazyn energii](/baza-wiedzy/pwp-fotowoltaika-magazyn-energii).",
          ],
        },
        {
          type: "p",
          text: "Takie zestawienie ułatwia rozmowę z rzeczoznawcą, bo odpowiada na pytania, które wynikają bezpośrednio z przepisów.",
        },
      ],
    },
    {
      id: "jak-mozemy-pomoc",
      heading: "Jak możemy pomóc",
      blocks: [
        {
          type: "p",
          text: "Przygotowujemy dokumentację PWP w formie i zakresie oczekiwanym przez rzeczoznawcę, wspieramy komunikację na etapie uzgodnień i uwzględniamy uwagi w projekcie. Jeśli chcesz zacząć od wyceny, skorzystaj z [konfiguratora PWP](/#konfigurator) albo [skontaktuj się z inżynierem](/#kontakt).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kto uzgadnia projekt PWP?",
      answer:
        "Uzgodnienia dokonuje rzeczoznawca do spraw zabezpieczeń przeciwpożarowych, w trybie określonym rozporządzeniem MSWiA z 5 sierpnia 2023 r. (Dz.U. 2023 poz. 1563).",
    },
    {
      question: "Czy PWP trzeba uzgadniać osobno od reszty projektu?",
      answer:
        "Rozwiązanie PWP opisuje się w dokumentacji instalacji elektrycznej obiektu, która jest częścią dokumentacji projektowej. Zakres wymaganych uzgodnień dla konkretnego obiektu ustala projektant prowadzący, zgodnie z przepisami.",
    },
    {
      question: "Jakie dane są potrzebne do uzgodnienia PWP?",
      answer:
        "Przede wszystkim parametry obiektu i stref pożarowych, układ zasilania wraz ze źródłami, koncepcja zakresu odcinanych obwodów, lokalizacja urządzeń wykonawczego i uruchamiającego oraz schematy z opisem działania.",
    },
  ],
  sources: [
    {
      label:
        "Rozporządzenie Ministra Spraw Wewnętrznych i Administracji z dnia 5 sierpnia 2023 r. w sprawie uzgadniania projektu zagospodarowania działki lub terenu, projektu architektoniczno-budowlanego, projektu technicznego oraz projektu urządzenia przeciwpożarowego pod względem zgodności z wymaganiami ochrony przeciwpożarowej (Dz.U. 2023 poz. 1563)",
      url: "https://api.sejm.gov.pl/eli/acts/DU/2023/1563/text.html",
    },
    {
      label:
        "Rozporządzenie Ministra Finansów i Gospodarki z dnia 20 listopada 2026 r. w sprawie warunków technicznych, jakim powinny odpowiadać budynki i ich usytuowanie, oraz warunków technicznych użytkowania budynków mieszkalnych (Dz.U. 2026 poz. 1579)",
      url: "https://api.sejm.gov.pl/eli/acts/DU/2026/1579/text.pdf",
    },
  ],
  related: ["przeciwpozarowy-wylacznik-pradu-pwp", "pwp-fotowoltaika-magazyn-energii"],
};
