import { z } from "zod";
import { LeadDraftSchema } from "@/types/lead";

/**
 * The exhaustive set of actions the model may request. The model can only
 * ever emit one of these — never arbitrary code, filesystem, or network
 * access. Every argument object is re-validated here (never trusted just
 * because the model produced JSON matching the shape) before
 * tool-handlers.ts (Stage 6) does any real work.
 */

export const SearchKnowledgeBaseInputSchema = z.object({
  query: z.string().trim().min(1).max(200),
});

export const UpdateLeadDraftInputSchema = z.object({
  patch: LeadDraftSchema,
});

/**
 * Deliberately just a confirmation flag — the model never re-supplies lead
 * fields here. By the time `createLead` is called, the draft has already
 * been accumulated server-side via prior `updateLeadDraft` calls; the
 * handler builds and validates the full LeadCreateInput from that draft
 * (source/conversationId injected from request context, never from the
 * model), so the model has no way to mislabel a lead's origin or invent
 * contact fields it was never actually given.
 */
export const CreateLeadToolInputSchema = z.object({
  confirmed: z.literal(true, {
    message: "Zgłoszenie wymaga wyraźnego potwierdzenia przez klienta.",
  }),
});

export const SendLeadNotificationInputSchema = z.object({
  leadId: z.string().min(1),
});

export const RequestHumanContactInputSchema = z.object({
  reason: z.string().trim().max(500).optional(),
  contactPreference: z.enum(["phone", "email"]).optional(),
});

export const UploadLeadAttachmentInputSchema = z.object({
  draftId: z.string().min(1),
  fileName: z.string().min(1),
  size: z.number().int().positive(),
});

export const TOOL_NAMES = [
  "searchKnowledgeBase",
  "updateLeadDraft",
  "createLead",
  "sendLeadNotification",
  "requestHumanContact",
  "uploadLeadAttachment",
] as const;

export type ToolName = (typeof TOOL_NAMES)[number];

export const TOOL_INPUT_SCHEMAS = {
  searchKnowledgeBase: SearchKnowledgeBaseInputSchema,
  updateLeadDraft: UpdateLeadDraftInputSchema,
  createLead: CreateLeadToolInputSchema,
  sendLeadNotification: SendLeadNotificationInputSchema,
  requestHumanContact: RequestHumanContactInputSchema,
  uploadLeadAttachment: UploadLeadAttachmentInputSchema,
} as const;

/**
 * Anthropic tool-use JSON Schema definitions (hand-written, not
 * zod-to-json-schema-generated, to keep the model-facing tool surface
 * obviously auditable in one place). Kept structurally in sync with the
 * zod schemas above by tools.test.ts.
 */
export const ANTHROPIC_TOOL_DEFINITIONS = [
  {
    name: "searchKnowledgeBase",
    description:
      "Szuka odpowiedzi w zatwierdzonej bazie wiedzy FIRE CUT (usługi, proces, certyfikacja, cennik, FAQ). Używaj zawsze, gdy klient zadaje pytanie merytoryczne, zanim odpowiesz z pamięci.",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Pytanie lub słowa kluczowe do wyszukania." },
      },
      required: ["query"],
    },
  },
  {
    name: "updateLeadDraft",
    description:
      "Zapisuje częściowe dane zebrane od klienta w roboczym zgłoszeniu (draft). Wywołuj po każdej odpowiedzi klienta zawierającej nową informację. Nie tworzy jeszcze zgłoszenia.",
    input_schema: {
      type: "object",
      properties: {
        patch: {
          type: "object",
          description: "Tylko pola, które właśnie ustalono; pozostałe pomiń.",
        },
      },
      required: ["patch"],
    },
  },
  {
    name: "createLead",
    description:
      "Tworzy i zapisuje zgłoszenie. Wolno wywołać WYŁĄCZNIE gdy klient jawnie potwierdził wysyłkę (confirmed=true) na ekranie podsumowania — nigdy samodzielnie.",
    input_schema: {
      type: "object",
      properties: {
        confirmed: { type: "boolean", description: "Musi być true; ustawiane wyłącznie przez UI." },
      },
      required: ["confirmed"],
    },
  },
  {
    name: "sendLeadNotification",
    description: "Wysyła powiadomienie e-mail o istniejącym zgłoszeniu do zespołu FIRE CUT.",
    input_schema: {
      type: "object",
      properties: {
        leadId: { type: "string" },
      },
      required: ["leadId"],
    },
  },
  {
    name: "requestHumanContact",
    description: "Rejestruje prośbę klienta o kontakt z człowiekiem zamiast dalszej rozmowy z agentem.",
    input_schema: {
      type: "object",
      properties: {
        reason: { type: "string" },
        contactPreference: { type: "string", enum: ["phone", "email"] },
      },
    },
  },
  {
    name: "uploadLeadAttachment",
    description: "Rejestruje metadane pliku przesłanego przez klienta w trakcie rozmowy.",
    input_schema: {
      type: "object",
      properties: {
        draftId: { type: "string" },
        fileName: { type: "string" },
        size: { type: "number" },
      },
      required: ["draftId", "fileName", "size"],
    },
  },
] as const;
