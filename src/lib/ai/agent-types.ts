import type { LeadDraft } from "@/types/lead";

/** Shared request/response contract between mock mode and (Stage 6) live mode. */

export interface AgentChatMessage {
  role: "user" | "assistant";
  text: string;
}

export interface AgentTurnRequest {
  conversationId: string;
  history: AgentChatMessage[];
  draft: LeadDraft;
  userMessage: string;
}

export type ConversationStage =
  | "intro"
  | "collecting"
  | "summary"
  | "created"
  | "human_requested"
  | "cancelled";

export interface AgentTurnResult {
  message: string;
  quickReplies: string[];
  draft: LeadDraft;
  stage: ConversationStage;
  lead?: { leadId: string; leadNumber: string };
}
