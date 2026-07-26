export interface ProductionStep {
  label: string;
}

export const productionSteps: ProductionStep[] = [
  { label: "Projektowanie schematów" },
  { label: "Prefabrykacja obudów" },
  { label: "Montaż aparatury" },
  { label: "Znakowanie przewodów" },
  { label: "Wykonywanie połączeń" },
  { label: "Kontrola jakości" },
  { label: "Testy elektryczne" },
  { label: "Pakowanie i wysyłka" },
];
