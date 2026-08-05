import { leadStore } from "./store";
import { sendLeadNotification } from "@/lib/email/send-lead-notification";
import type { Lead, LeadCreateInput } from "@/types/lead";

/**
 * The single entry point for turning a validated draft into a persisted
 * Lead — called by both the traditional form (`/api/contact`) and the chat
 * agent's `createLead` tool handler, so every lead goes through the same
 * validation, numbering, storage and notification path regardless of source.
 */
export async function createLead(input: LeadCreateInput): Promise<Lead> {
  const lead = await leadStore.create(input);

  // Notification failures must never block the customer-facing confirmation —
  // the lead is already safely persisted at this point.
  await sendLeadNotification(lead).catch(() => undefined);

  return lead;
}
