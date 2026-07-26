export const queryTypes: string[] = [
  "Nowy układ PWP",
  "Modernizacja istniejącego PWP",
  "Wymiana urządzenia",
  "Ekspertyza",
  "Projekt",
  "Uzgodnienie",
  "Samo uruchomienie",
  "Przegląd okresowy",
  "Nie wiem — potrzebuję konsultacji",
];

export const objectTypes: string[] = [
  "Hala produkcyjna",
  "Magazyn",
  "Budynek biurowy",
  "Budynek mieszkalny",
  "Szkoła",
  "Hotel",
  "Obiekt handlowy",
  "Szpital lub placówka medyczna",
  "Obiekt użyteczności publicznej",
  "Stacja transformatorowa",
  "Infrastruktura krytyczna",
  "Inny obiekt",
];

export interface PowerSystemField {
  key: string;
  label: string;
  type: "number" | "text" | "select";
  options?: string[];
}

export const powerSystemFields: PowerSystemField[] = [
  { key: "przylacza", label: "Liczba przyłączy", type: "number" },
  { key: "transformatory", label: "Liczba transformatorów", type: "number" },
  { key: "agregaty", label: "Liczba agregatów", type: "number" },
  { key: "ups", label: "Liczba UPS-ów", type: "number" },
  { key: "fotowoltaika", label: "Instalacja fotowoltaiczna", type: "select", options: ["Tak", "Nie"] },
  { key: "magazynEnergii", label: "Magazyn energii", type: "select", options: ["Tak", "Nie"] },
  { key: "zasilaniePozarowe", label: "Zasilanie pożarowe", type: "select", options: ["Tak", "Nie"] },
  { key: "napiecie", label: "Napięcie znamionowe", type: "text" },
  { key: "prad", label: "Prąd znamionowy rozdzielnicy", type: "text" },
  { key: "liczbaRozdzielnic", label: "Liczba rozdzielnic objętych wyłączeniem", type: "number" },
];

export const scopeOptions: string[] = [
  "Analiza dokumentacji",
  "Wizja lokalna",
  "Projekt",
  "Uzgodnienie rzeczoznawcy",
  "Produkcja urządzenia",
  "Dostawa",
  "Montaż",
  "Wykonanie tras kablowych",
  "Uruchomienie",
  "Pomiary",
  "Protokół",
  "Dokumentacja powykonawcza",
  "Serwis",
];

export const documentTypes: string[] = [
  "Projekt elektryczny",
  "Schemat rozdzielnicy",
  "Scenariusz pożarowy",
  "Instrukcja bezpieczeństwa pożarowego",
  "Zdjęcia rozdzielnicy",
  "Zdjęcia istniejącego przycisku",
  "Inne pliki (PDF, JPG, PNG, DOCX, DWG)",
];

export const acceptedFileExtensions = ".pdf,.jpg,.jpeg,.png,.docx,.dwg";

export const timingOptions: string[] = [
  "Jak najszybciej",
  "1–3 miesiące",
  "3–6 miesięcy",
  "Powyżej 6 miesięcy",
  "Jeszcze nie wiem",
];
