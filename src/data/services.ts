import type { ServiceTile } from "@/types/content";

export const services: (ServiceTile & { details: string[] })[] = [
  {
    slug: "wycena-pwp",
    title: "Wyceń swój PWP",
    description:
      "Szybka wycena kompletnego rozwiązania na podstawie podstawowych danych technicznych.",
    icon: "quote",
    details: [
      "Wystarczą podstawowe parametry układu zasilania",
      "Wstępna wycena bez konieczności wizji lokalnej",
      "Formularz zajmuje kilka minut",
    ],
  },
  {
    slug: "dobor-rozwiazania",
    title: "Dobór rozwiązania",
    description:
      "Dobór przycisku, obudowy, elementu wykonawczego, sygnalizacji i sposobu sterowania.",
    icon: "select",
    details: [
      "Dopasowanie do istniejącej infrastruktury",
      "Uwzględnienie warunków środowiskowych obiektu",
      "Rekomendacja sposobu sterowania i sygnalizacji",
    ],
  },
  {
    slug: "projekt-pwp",
    title: "Projekt PWP",
    description:
      "Projekt wyłącznika przeciwpożarowego prądu — dokumentacja projektowa, schematy, opisy działania i zestawienie urządzeń.",
    icon: "blueprint",
    details: [
      "Schematy elektryczne i opis działania układu",
      "Zestawienie materiałowe i urządzeń",
      "Dokumentacja przygotowana pod uzgodnienie",
    ],
  },
  {
    slug: "uzgodnienie-pwp",
    title: "Uzgodnienie PWP",
    description:
      "Uzgodnienie PWP z rzeczoznawcą do spraw zabezpieczeń przeciwpożarowych — kompletna dokumentacja i wsparcie w całym procesie.",
    icon: "agreement",
    details: [
      "Komplet dokumentacji w formie oczekiwanej przez rzeczoznawcę",
      "Wsparcie w komunikacji na etapie uzgodnień",
      "Uwzględnienie uwag i naniesienie poprawek",
    ],
  },
  {
    slug: "ekspertyza-instalacji",
    title: "Ekspertyza istniejącej instalacji",
    description:
      "Ocena istniejącego układu PWP, jego zgodności z dokumentacją oraz prawidłowości działania.",
    icon: "audit",
    details: [
      "Weryfikacja zgodności z dokumentacją projektową",
      "Próba funkcjonalna elementów wykonawczych",
      "Raport niezgodności i zalecenia",
    ],
  },
  {
    slug: "dopuszczenie-jednostkowe",
    title: "Dopuszczenie jednostkowe",
    description:
      "Wsparcie w przygotowaniu indywidualnego rozwiązania technicznego dla konkretnego obiektu.",
    icon: "certificate",
    details: [
      "Rozwiązanie dopasowane do nietypowego układu",
      "Dokumentacja przygotowana pod indywidualne uzgodnienie",
      "Możliwość zastosowania przy modernizacji",
    ],
  },
  {
    slug: "produkcja-prefabrykacja",
    title: "Produkcja i prefabrykacja",
    description:
      "Produkcja wyłączników PWP i kompletnych zestawów — obudowy, układy sterowania i elementy wykonawcze.",
    icon: "factory",
    details: [
      "Wykonanie zgodnie z zatwierdzoną konfiguracją",
      "Kontrola jakości na każdym etapie produkcji",
      "Testy elektryczne przed wysyłką",
    ],
  },
  {
    slug: "montaz-uruchomienie",
    title: "Montaż i uruchomienie",
    description:
      "Montaż instalacji, podłączenie urządzeń, konfiguracja, testy i protokoły.",
    icon: "install",
    details: [
      "Montaż zgodny z zatwierdzonym projektem",
      "Próby funkcjonalne i pomiary elektryczne",
      "Protokół z uruchomienia",
    ],
  },
  {
    slug: "przeglady-serwis",
    title: "Przeglądy i serwis",
    description:
      "Okresowe próby działania, pomiary, kontrola sterowania i dokumentacja z przeglądu.",
    icon: "service",
    details: [
      "Harmonogram przeglądów dopasowany do obiektu",
      "Kontrola sygnalizacji i elementów wykonawczych",
      "Dokumentacja z każdego przeglądu",
    ],
  },
];
