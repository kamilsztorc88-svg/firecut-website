import { z } from "zod";

export const LeadSourceEnum = z.enum(["agent", "form"]);
export const LeadStatusEnum = z.enum([
  "nowe",
  "do kontaktu",
  "skontaktowano się",
  "oczekiwanie na dokumentację",
  "wycena w przygotowaniu",
  "oferta wysłana",
  "zamknięte",
  "odrzucone",
]);

export const AttachmentRefSchema = z.object({
  name: z.string(),
  storedPath: z.string().optional(),
  size: z.number().optional(),
  type: z.string().optional(),
});

/**
 * Technical/qualifying fields are optional and may hold the literal value
 * "nieznane" — the customer was asked but doesn't know. `null`/`undefined`
 * means "not asked yet". Neither state may block lead creation.
 */
const technicalField = z.string().trim().min(1).nullable().optional();

export const LeadDraftSchema = z.object({
  serviceCategory: technicalField,
  buildingType: technicalField,
  investmentType: technicalField,
  investmentLocation: technicalField,
  requestedScope: z.array(z.string()).optional(),
  mainCurrent: technicalField,
  mainSwitchType: technicalField,
  numberOfPwpButtons: technicalField,
  signallingRequirements: technicalField,
  certificationRequirement: technicalField,
  unitApprovalRequirement: technicalField,
  projectAvailable: technicalField,
  requestedDeadline: technicalField,
  customerDescription: technicalField,
  aiSummary: technicalField,
  customerName: technicalField,
  companyName: technicalField,
  email: technicalField,
  phone: technicalField,
  attachments: z.array(AttachmentRefSchema).optional(),
});

/** Has a contact method — exported so tool schemas can reuse the same rule. */
export function hasContactMethod(data: { email?: string | null; phone?: string | null }): boolean {
  return Boolean(data.email?.trim()) || Boolean(data.phone?.trim());
}

/**
 * Object shape shared by the form's create-input and the chat agent's
 * `createLead` tool input (the latter extends this further with a
 * `confirmed` flag in lib/ai/tools.ts) — kept as a plain object schema
 * (pre-`.refine()`) so both call sites can extend it before adding the
 * cross-field contact-method check.
 */
export const LeadCreateFieldsSchema = LeadDraftSchema.extend({
  source: LeadSourceEnum,
  conversationId: z.string().nullable().optional(),
  customerName: z.string().trim().min(1, "Podaj imię i nazwisko."),
  investmentLocation: z.string().trim().min(1, "Podaj lokalizację inwestycji."),
  consentAccepted: z.literal(true, {
    message: "Wymagana zgoda nie została zaakceptowana.",
  }),
});

export const LeadCreateInputSchema = LeadCreateFieldsSchema.refine(hasContactMethod, {
  message: "Podaj telefon lub adres e-mail.",
  path: ["email"],
});

export const LeadSchema = z.object({
  leadId: z.string(),
  leadNumber: z.string(),
  createdAt: z.string(),
  source: LeadSourceEnum,
  conversationId: z.string().nullable(),
  serviceCategory: z.string().nullable(),
  customerName: z.string(),
  companyName: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  investmentLocation: z.string(),
  buildingType: z.string().nullable(),
  investmentType: z.string().nullable(),
  requestedScope: z.array(z.string()),
  mainCurrent: z.string().nullable(),
  mainSwitchType: z.string().nullable(),
  numberOfPwpButtons: z.string().nullable(),
  signallingRequirements: z.string().nullable(),
  certificationRequirement: z.string().nullable(),
  unitApprovalRequirement: z.string().nullable(),
  projectAvailable: z.string().nullable(),
  requestedDeadline: z.string().nullable(),
  customerDescription: z.string().nullable(),
  aiSummary: z.string().nullable(),
  attachments: z.array(AttachmentRefSchema),
  consentAccepted: z.literal(true),
  leadStatus: LeadStatusEnum,
});

export type Lead = z.infer<typeof LeadSchema>;
export type LeadDraft = z.infer<typeof LeadDraftSchema>;
export type LeadCreateInput = z.infer<typeof LeadCreateInputSchema>;
export type LeadStatus = z.infer<typeof LeadStatusEnum>;
export type LeadSource = z.infer<typeof LeadSourceEnum>;
export type AttachmentRef = z.infer<typeof AttachmentRefSchema>;

export const LEAD_STATUSES = LeadStatusEnum.options;
