import { runMockScript } from "./script";
import { createLead } from "@/lib/leads/create-lead";
import type { AgentTurnRequest, AgentTurnResult } from "../agent-types";

/**
 * Deterministic stand-in for the live Anthropic agent loop — same call
 * signature, no `@anthropic-ai/sdk` import and no network call to any model
 * provider. Still calls the *real* lead store and email sender, so
 * `AI_AGENT_MODE=mock` demos the entire flow (including a real lead landing
 * in the admin view) with zero API key required.
 */
export async function runMockTurn(
  request: AgentTurnRequest & { confirmed?: boolean },
): Promise<AgentTurnResult> {
  const result = runMockScript({
    draft: request.draft,
    userMessage: request.userMessage,
    isFirstTurn: request.history.length === 0,
    confirmed: request.confirmed,
  });

  if (!result.requestLeadCreation) {
    return {
      message: result.message,
      quickReplies: result.quickReplies,
      draft: result.draft,
      stage: result.stage,
    };
  }

  const draft = result.draft;
  const lead = await createLead({
    source: "agent",
    conversationId: request.conversationId,
    serviceCategory: draft.serviceCategory ?? null,
    buildingType: draft.buildingType ?? null,
    investmentType: draft.investmentType ?? null,
    investmentLocation: draft.investmentLocation?.trim() || "nieznana",
    requestedScope: draft.requestedScope ?? [],
    mainCurrent: draft.mainCurrent ?? null,
    mainSwitchType: draft.mainSwitchType ?? null,
    numberOfPwpButtons: draft.numberOfPwpButtons ?? null,
    signallingRequirements: draft.signallingRequirements ?? null,
    certificationRequirement: draft.certificationRequirement ?? null,
    unitApprovalRequirement: draft.unitApprovalRequirement ?? null,
    projectAvailable: draft.projectAvailable ?? null,
    requestedDeadline: draft.requestedDeadline ?? null,
    customerDescription: draft.customerDescription ?? null,
    aiSummary: result.message,
    customerName: draft.customerName?.trim() || "Klient (agent AI)",
    companyName: draft.companyName ?? null,
    email: draft.email ?? null,
    phone: draft.phone ?? null,
    attachments: draft.attachments ?? [],
    consentAccepted: true,
  });

  return {
    message: `${result.message}\n\nNumer zgłoszenia: ${lead.leadNumber}.`,
    quickReplies: [],
    draft: result.draft,
    stage: "created",
    lead: { leadId: lead.leadId, leadNumber: lead.leadNumber },
  };
}
