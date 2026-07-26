import type { ProcessStep } from "@/types/content";

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Rozmowa i analiza potrzeb",
    description: "Ustalamy zakres, rodzaj obiektu i wstępne wymagania techniczne.",
  },
  {
    step: 2,
    title: "Analiza dokumentacji lub wizja lokalna",
    description: "Sprawdzamy istniejącą dokumentację lub weryfikujemy obiekt na miejscu.",
  },
  {
    step: 3,
    title: "Dobór sposobu realizacji",
    description: "Wskazujemy, czy rozwiązanie oprzeć na urządzeniach z CNBOP, czy o dopuszczenie jednostkowe.",
  },
  {
    step: 4,
    title: "Projekt i uzgodnienie",
    description: "Przygotowujemy dokumentację projektową i prowadzimy uzgodnienie z rzeczoznawcą.",
  },
  {
    step: 5,
    title: "Produkcja lub prefabrykacja",
    description: "Wykonujemy urządzenie zgodnie z zatwierdzoną konfiguracją.",
  },
  {
    step: 6,
    title: "Dostawa i montaż",
    description: "Dostarczamy i montujemy instalację zgodnie z projektem.",
  },
  {
    step: 7,
    title: "Uruchomienie i testy",
    description: "Wykonujemy próby funkcjonalne i pomiary elektryczne.",
  },
  {
    step: 8,
    title: "Dokumentacja odbiorowa",
    description: "Przygotowujemy protokoły i komplet dokumentów do odbioru.",
  },
  {
    step: 9,
    title: "Serwis i przeglądy",
    description: "Zapewniamy okresowe przeglądy i wsparcie serwisowe po realizacji.",
  },
];
