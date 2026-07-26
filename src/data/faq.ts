import type { FaqItem } from "@/types/content";

export const faqItems: FaqItem[] = [
  {
    question: "Czym jest przeciwpożarowy wyłącznik prądu?",
    answer:
      "To układ umożliwiający odcięcie zasilania elektrycznego obiektu lub jego części w sytuacji pożaru, tak aby ograniczyć zagrożenie porażeniem i rozprzestrzenianie się awarii, przy jednoczesnym zachowaniu zasilania obwodów, które zgodnie z przepisami i scenariuszem pożarowym muszą pozostać czynne.",
  },
  {
    question: "Czy PWP wyłącza wszystkie obwody w budynku?",
    answer:
      "Nie zawsze. Zakres wyłączenia zależy od projektu, układu zasilania i scenariusza pożarowego konkretnego obiektu — część obwodów (np. zasilających urządzenia przeciwpożarowe) może być celowo wyłączona z działania PWP.",
  },
  {
    question: "Jakie urządzenia powinny pozostać zasilane podczas pożaru?",
    answer:
      "To ustala projekt i scenariusz pożarowy obiektu — najczęściej dotyczy to urządzeń przeciwpożarowych takich jak pompy, wentylatory oddymiające czy oświetlenie awaryjne. Dokładny zakres zależy od konkretnego budynku.",
  },
  {
    question: "Czy każdy PWP musi posiadać certyfikat CNBOP?",
    answer:
      "Nie ma jednej uniwersalnej odpowiedzi. Rozwiązania realizujemy na urządzeniach posiadających odpowiednie dokumenty CNBOP lub w formule dopuszczenia jednostkowego — zależnie od wymagań projektu, obiektu i uzgodnień z rzeczoznawcą.",
  },
  {
    question: "Czym różni się rozwiązanie certyfikowane od dopuszczenia jednostkowego?",
    answer:
      "Rozwiązanie na urządzeniach z dokumentacją CNBOP opiera się o gotową, określoną konfigurację. Dopuszczenie jednostkowe to indywidualne rozwiązanie techniczne przygotowane i uzgodnione dla konkretnego obiektu, gdy standardowa konfiguracja nie ma zastosowania.",
  },
  {
    question: "Kto może zaprojektować układ PWP?",
    answer:
      "Projekt powinna przygotować osoba z odpowiednimi uprawnieniami budowlano-elektrycznymi, a zakres i sposób dopuszczenia rozwiązania każdorazowo ustala się z rzeczoznawcą do spraw zabezpieczeń przeciwpożarowych.",
  },
  {
    question: "Czy konieczne jest uzgodnienie z rzeczoznawcą?",
    answer:
      "W większości przypadków tak — zakres dokumentacji i konieczność uzgodnienia zależą od charakteru obiektu i obowiązujących dla niego wymagań. Potwierdzamy to indywidualnie na etapie analizy.",
  },
  {
    question: "Czy można wykorzystać istniejący wyłącznik główny?",
    answer:
      "Czasami tak, jeśli spełnia wymagane funkcje i parametry — wymaga to jednak analizy istniejącej instalacji i jej zgodności z aktualnymi wymaganiami dla PWP.",
  },
  {
    question: "Czy można zmodernizować istniejący PWP?",
    answer:
      "Tak. Modernizacja jest częstym zakresem naszych realizacji — zaczyna się od ekspertyzy istniejącego układu i oceny, co wymaga dostosowania.",
  },
  {
    question: "Jak wygląda próba działania PWP?",
    answer:
      "Obejmuje sprawdzenie zadziałania elementu wykonawczego, kontrolę sygnalizacji oraz weryfikację, czy zakres wyłączenia i pozostawione obwody są zgodne z dokumentacją projektową.",
  },
  {
    question: "Jak często należy wykonywać przegląd?",
    answer:
      "Częstotliwość przeglądów wynika z dokumentacji techniczno-ruchowej urządzeń oraz przepisów dotyczących konkretnego obiektu — ustalamy ją indywidualnie w ramach umowy serwisowej.",
  },
  {
    question: "Jakie dokumenty są potrzebne do wyceny?",
    answer:
      "Pomocne są: projekt elektryczny lub schemat rozdzielnicy, scenariusz pożarowy lub instrukcja bezpieczeństwa pożarowego oraz zdjęcia istniejącej instalacji. Brak części dokumentów nie wyklucza wstępnej wyceny.",
  },
  {
    question: "Ile kosztuje wykonanie PWP?",
    answer:
      "Koszt zależy od zakresu prac, sposobu realizacji (urządzenia z CNBOP lub dopuszczenie jednostkowe) oraz złożoności obiektu. Wycenę przygotowujemy indywidualnie po analizie zgłoszenia.",
  },
  {
    question: "Ile trwa realizacja?",
    answer:
      "Czas zależy od zakresu — od samego uruchomienia po pełny proces projekt–uzgodnienie–produkcja–montaż. Orientacyjny termin podajemy po analizie zgłoszenia.",
  },
  {
    question: "Czy wykonujecie realizacje na terenie całej Polski?",
    answer:
      "Tak, realizujemy projekty w całej Polsce — zakres logistyczny i termin ustalamy indywidualnie przy wycenie.",
  },
];
