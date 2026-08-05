import {
  FIRST_MESSAGE,
  INITIAL_QUICK_REPLIES,
  SWITCH_TO_FORM_REPLY,
  HUMAN_CONTACT_REPLY,
  TECHNICAL_QUESTION_REPLY,
  CONVERSATION_STEPS,
  SUMMARY_FIELD_LABELS,
  SUMMARY_CONFIRM_MESSAGE,
  UNKNOWN_KB_ANSWER,
  type ConversationStep,
} from "@/data/agent-conversation";
import { isValidEmail, isValidPhone } from "@/lib/validation";
import { searchKnowledgeBase } from "@/lib/knowledge-base";
import type { LeadDraft } from "@/types/lead";
import type { ConversationStage } from "../agent-types";

const SUMMARY_QUICK_REPLIES = [
  "Wyślij zgłoszenie",
  "Popraw dane",
  "Dodaj załącznik",
  "Porozmawiaj z człowiekiem",
  "Anuluj",
];

function isEmpty(value: unknown): boolean {
  if (value == null) return true;
  if (Array.isArray(value)) return value.length === 0;
  return String(value).trim() === "";
}

function hasContact(draft: LeadDraft): boolean {
  return Boolean(draft.email?.trim()) || Boolean(draft.phone?.trim());
}

/** First still-unanswered step, or null if every step (and contact) is filled in. */
export function findCurrentStep(draft: LeadDraft): ConversationStep | null {
  for (const step of CONVERSATION_STEPS) {
    if (step.field === "contact") {
      if (!hasContact(draft)) return step;
      continue;
    }
    if (isEmpty(draft[step.field as keyof LeadDraft])) return step;
  }
  return null;
}

function applyAnswer(draft: LeadDraft, step: ConversationStep, answer: string): LeadDraft {
  const trimmed = answer.trim();
  const next = { ...draft };

  switch (step.field) {
    case "requestedScope": {
      const parts = trimmed
        .split(/,| i |\/|;/gi)
        .map((s) => s.trim())
        .filter(Boolean);
      next.requestedScope = parts.length ? parts : [trimmed];
      break;
    }
    case "contact": {
      if (isValidEmail(trimmed)) next.email = trimmed;
      else if (isValidPhone(trimmed)) next.phone = trimmed;
      else if (trimmed.includes("@")) next.email = trimmed;
      else next.phone = trimmed;
      break;
    }
    default: {
      (next as Record<string, unknown>)[step.field] = trimmed;
    }
  }

  return next;
}

function buildSummaryMessage(draft: LeadDraft): string {
  const lines: string[] = ["Podsumowanie zgłoszenia:"];
  if (draft.serviceCategory) lines.push(`— Rodzaj zapytania: ${draft.serviceCategory}`);

  for (const step of CONVERSATION_STEPS) {
    if (step.field === "contact") {
      const contact = [draft.phone, draft.email].filter(Boolean).join(" / ");
      lines.push(`— ${SUMMARY_FIELD_LABELS.customerName ?? "Kontakt"}: ${contact || "brak"}`);
      continue;
    }
    const value = draft[step.field as keyof LeadDraft];
    const label = SUMMARY_FIELD_LABELS[step.field] ?? step.field;
    if (step.field === "customerName") {
      lines.push(`— Imię/firma: ${draft.customerName ?? "brak"}`);
      continue;
    }
    lines.push(`— ${label}: ${Array.isArray(value) ? value.join(", ") : (value ?? "nieznane")}`);
  }

  lines.push(
    "",
    "Czy wszystko się zgadza? Po potwierdzeniu i akceptacji zgody prześlemy zgłoszenie do zespołu FIRE CUT.",
  );
  return lines.join("\n");
}

export interface MockScriptContext {
  draft: LeadDraft;
  userMessage: string;
  isFirstTurn: boolean;
  confirmed?: boolean;
}

export interface MockScriptResult {
  message: string;
  quickReplies: string[];
  draft: LeadDraft;
  stage: ConversationStage;
  /** Set only when the script determines a lead should actually be created by the caller. */
  requestLeadCreation?: boolean;
}

/** Pure, deterministic conversation state machine — no network/model calls. */
export function runMockScript(ctx: MockScriptContext): MockScriptResult {
  const { draft, userMessage, isFirstTurn } = ctx;

  if (isFirstTurn) {
    return {
      message: FIRST_MESSAGE,
      quickReplies: [...INITIAL_QUICK_REPLIES],
      draft,
      stage: "intro",
    };
  }

  if (userMessage === SWITCH_TO_FORM_REPLY) {
    return {
      message: "Dobrze — przechodzimy do formularza. Twoje odpowiedzi zostaną zachowane.",
      quickReplies: [],
      draft,
      stage: "cancelled",
    };
  }

  if (userMessage === HUMAN_CONTACT_REPLY) {
    return {
      message: "Jasne, przekażę informację, że wolisz porozmawiać bezpośrednio z człowiekiem.",
      quickReplies: [],
      draft,
      stage: "human_requested",
    };
  }

  // Not yet asked a technical question this turn, but chose that intro option.
  if (userMessage === TECHNICAL_QUESTION_REPLY && !draft.serviceCategory) {
    return {
      message: "Jasne, o co chciałbyś zapytać?",
      quickReplies: [],
      draft: { ...draft, serviceCategory: "Pytanie techniczne" },
      stage: "collecting",
    };
  }

  // First free-text message after choosing "Mam pytanie techniczne".
  if (draft.serviceCategory === "Pytanie techniczne" && !draft.customerDescription) {
    const [top] = searchKnowledgeBase(userMessage, 1);
    const answer = top ? top.doc.content : UNKNOWN_KB_ANSWER;
    const updatedDraft = { ...draft, customerDescription: `Pytanie: ${userMessage}` };
    return {
      message: `${answer}\n\nCzy chcesz, żebym zebrał kilka informacji i przygotował zgłoszenie do zespołu?`,
      quickReplies: ["Tak, przygotujmy zgłoszenie", "Nie, to wszystko"],
      draft: updatedDraft,
      stage: "collecting",
    };
  }

  if (userMessage === "Nie, to wszystko") {
    return {
      message: "Rozumiem, jestem tutaj, gdyby pojawiły się kolejne pytania.",
      quickReplies: [],
      draft,
      stage: "cancelled",
    };
  }

  // Set serviceCategory from the initial quick-reply choice (or free text) and
  // move straight into qualifying questions.
  let workingDraft = draft;
  if (!workingDraft.serviceCategory) {
    workingDraft = { ...workingDraft, serviceCategory: userMessage };
  } else {
    const currentStepBeforeAnswer = findCurrentStep(workingDraft);
    if (currentStepBeforeAnswer && userMessage === "Tak, przygotujmy zgłoszenie") {
      // Skip re-answering — proceed straight to the first qualifying step.
    } else if (currentStepBeforeAnswer) {
      workingDraft = applyAnswer(workingDraft, currentStepBeforeAnswer, userMessage);
    }
  }

  const nextStep = findCurrentStep(workingDraft);
  if (nextStep) {
    return {
      message: nextStep.question,
      quickReplies: nextStep.quickReplies ?? [],
      draft: workingDraft,
      stage: "collecting",
    };
  }

  // Every qualifying step answered — summary stage.
  if (userMessage === "Wyślij zgłoszenie") {
    if (!ctx.confirmed) {
      return {
        message:
          "Zanim wyślę zgłoszenie, potwierdź proszę zgodę na kontakt i przetwarzanie danych zaznaczeniem checkboxa przy przycisku.",
        quickReplies: SUMMARY_QUICK_REPLIES,
        draft: workingDraft,
        stage: "summary",
      };
    }
    return {
      message: SUMMARY_CONFIRM_MESSAGE,
      quickReplies: [],
      draft: workingDraft,
      stage: "created",
      requestLeadCreation: true,
    };
  }

  if (userMessage === "Popraw dane") {
    const reset: LeadDraft = {
      ...workingDraft,
      buildingType: null,
      investmentLocation: null,
      projectAvailable: null,
      mainCurrent: null,
      mainSwitchType: null,
      numberOfPwpButtons: null,
      signallingRequirements: null,
      certificationRequirement: null,
      unitApprovalRequirement: null,
      requestedScope: [],
      requestedDeadline: null,
    };
    const firstStep = findCurrentStep(reset)!;
    return {
      message: `Zacznijmy ponownie od tego punktu: ${firstStep.question}`,
      quickReplies: firstStep.quickReplies ?? [],
      draft: reset,
      stage: "collecting",
    };
  }

  if (userMessage === "Dodaj załącznik") {
    return {
      message: "Użyj przycisku „Dodaj załącznik” poniżej, aby dołączyć plik do zgłoszenia.",
      quickReplies: SUMMARY_QUICK_REPLIES,
      draft: workingDraft,
      stage: "summary",
    };
  }

  if (userMessage === "Porozmawiaj z człowiekiem") {
    return {
      message: "Przekazuję prośbę o kontakt z człowiekiem.",
      quickReplies: [],
      draft: workingDraft,
      stage: "human_requested",
    };
  }

  if (userMessage === "Anuluj") {
    return {
      message: "Anulowano. Rozmowa pozostaje zapisana, gdybyś chciał wrócić później.",
      quickReplies: [],
      draft: workingDraft,
      stage: "cancelled",
    };
  }

  return {
    message: buildSummaryMessage(workingDraft),
    quickReplies: SUMMARY_QUICK_REPLIES,
    draft: workingDraft,
    stage: "summary",
  };
}
