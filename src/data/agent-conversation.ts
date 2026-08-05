import { objectTypes, timingOptions } from "./configurator";

export const AI_DISCLOSURE_TEXT =
  "Rozmawiasz z asystentem AI FIRE CUT. Nie zastępuje on projektanta ani rzeczoznawcy — przygotowuje zgłoszenie dla naszego zespołu.";

export const FIRST_MESSAGE =
  "Dzień dobry. Pomogę ustalić, jakiego rozwiązania PWP potrzebujesz. Możesz odpowiedzieć na kilka pytań albo od razu przejść do formularza.";

export const INITIAL_QUICK_REPLIES = [
  "Potrzebuję kompletnego zestawu PWP",
  "Potrzebuję projektu",
  "Modernizuję istniejący PWP",
  "Potrzebuję uzgodnienia lub dopuszczenia",
  "Mam pytanie techniczne",
  "Chcę przesłać zapytanie",
  "Wolę wypełnić formularz",
  "Chcę porozmawiać z człowiekiem",
] as const;

export const SWITCH_TO_FORM_REPLY = "Wolę wypełnić formularz";
export const HUMAN_CONTACT_REPLY = "Chcę porozmawiać z człowiekiem";
export const TECHNICAL_QUESTION_REPLY = "Mam pytanie techniczne";

export const UNKNOWN_ANSWER = "Nie wiem";
export const YES_NO_UNKNOWN = ["Tak", "Nie", UNKNOWN_ANSWER];

export interface ConversationStep {
  id: string;
  field:
    | "buildingType"
    | "investmentLocation"
    | "projectAvailable"
    | "mainCurrent"
    | "mainSwitchType"
    | "numberOfPwpButtons"
    | "signallingRequirements"
    | "certificationRequirement"
    | "unitApprovalRequirement"
    | "requestedScope"
    | "requestedDeadline"
    | "customerName"
    | "contact";
  question: string;
  helperText?: string;
  quickReplies?: string[];
  freeText: boolean;
}

/** Ordered qualifying questions — one at a time, "Nie wiem" always accepted. */
export const CONVERSATION_STEPS: ConversationStep[] = [
  {
    id: "buildingType",
    field: "buildingType",
    question: "Jakiego rodzaju obiektu dotyczy zapytanie?",
    quickReplies: [...objectTypes],
    freeText: true,
  },
  {
    id: "investmentLocation",
    field: "investmentLocation",
    question: "Gdzie znajduje się inwestycja? Wystarczy miejscowość.",
    freeText: true,
  },
  {
    id: "projectAvailable",
    field: "projectAvailable",
    question: "Czy posiadasz już projekt instalacji elektrycznej lub projekt przeciwpożarowy?",
    quickReplies: YES_NO_UNKNOWN,
    freeText: true,
  },
  {
    id: "mainCurrent",
    field: "mainCurrent",
    question:
      "Czy znany jest prąd znamionowy głównego zasilania? To pomaga dobrać odpowiedni aparat — jeśli nie znasz wartości, śmiało odpowiedz „nie wiem”.",
    quickReplies: [UNKNOWN_ANSWER],
    freeText: true,
  },
  {
    id: "mainSwitchType",
    field: "mainSwitchType",
    question: "Czy znany jest typ rozłącznika lub wyłącznika głównego w rozdzielnicy?",
    quickReplies: [UNKNOWN_ANSWER],
    freeText: true,
  },
  {
    id: "numberOfPwpButtons",
    field: "numberOfPwpButtons",
    question: "Ile przycisków PWP przewidziano w obiekcie?",
    quickReplies: ["1", "2–3", "Więcej niż 3", UNKNOWN_ANSWER],
    freeText: true,
  },
  {
    id: "signallingRequirements",
    field: "signallingRequirements",
    question: "Czy potrzebna jest sygnalizacja obecności napięcia lub zadziałania PWP?",
    quickReplies: YES_NO_UNKNOWN,
    freeText: true,
  },
  {
    id: "certificationRequirement",
    field: "certificationRequirement",
    question:
      "Czy rozwiązanie ma być oparte na urządzeniach z dokumentacją CNBOP? Jeśli nie wiesz, ustalimy to razem na dalszym etapie.",
    quickReplies: YES_NO_UNKNOWN,
    freeText: true,
  },
  {
    id: "unitApprovalRequirement",
    field: "unitApprovalRequirement",
    question: "Czy rozważane jest dopuszczenie jednostkowe zamiast gotowego urządzenia z CNBOP?",
    quickReplies: YES_NO_UNKNOWN,
    freeText: true,
  },
  {
    id: "requestedScope",
    field: "requestedScope",
    question:
      "Czego dokładnie ma dotyczyć nasza pomoc? Projektu, uzgodnienia, produkcji, montażu czy uruchomienia?",
    quickReplies: ["Projekt", "Uzgodnienie", "Produkcja", "Montaż", "Uruchomienie", "Kompletna realizacja"],
    freeText: true,
  },
  {
    id: "requestedDeadline",
    field: "requestedDeadline",
    question: "Jaki jest oczekiwany termin realizacji?",
    quickReplies: [...timingOptions],
    freeText: true,
  },
  {
    id: "customerName",
    field: "customerName",
    question: "Jak mogę się do Ciebie zwracać? Podaj imię i nazwisko lub nazwę firmy.",
    freeText: true,
  },
  {
    id: "contact",
    field: "contact",
    question: "Podaj telefon lub adres e-mail, na który mamy przygotować odpowiedź.",
    freeText: true,
  },
];

export const SUMMARY_FIELD_LABELS: Record<string, string> = {
  buildingType: "Rodzaj obiektu",
  investmentLocation: "Lokalizacja",
  projectAvailable: "Posiadany projekt",
  mainCurrent: "Prąd znamionowy",
  mainSwitchType: "Typ rozłącznika/wyłącznika",
  numberOfPwpButtons: "Liczba przycisków PWP",
  signallingRequirements: "Sygnalizacja",
  certificationRequirement: "Dokumentacja CNBOP",
  unitApprovalRequirement: "Dopuszczenie jednostkowe",
  requestedScope: "Zakres usługi",
  requestedDeadline: "Termin",
  customerName: "Kontakt",
  serviceCategory: "Rodzaj zapytania",
};

export const SUMMARY_CONFIRM_MESSAGE =
  "Dziękujemy. Dokumentacja została przyjęta do analizy. Skontaktujemy się w celu potwierdzenia zakresu technicznego.";

export const UNKNOWN_KB_ANSWER =
  "To wymaga weryfikacji przez naszego projektanta. Mogę zebrać potrzebne informacje i przekazać zgłoszenie.";
