import {
  SearchKnowledgeBaseInputSchema,
  UpdateLeadDraftInputSchema,
  CreateLeadToolInputSchema,
  SendLeadNotificationInputSchema,
  RequestHumanContactInputSchema,
  UploadLeadAttachmentInputSchema,
  type ToolName,
} from "./tools";
import { searchKnowledgeBase } from "@/lib/knowledge-base";
import { createLead } from "@/lib/leads/create-lead";
import { leadStore } from "@/lib/leads/store";
import { sendLeadNotification } from "@/lib/email/send-lead-notification";
import { validateAttachment } from "@/lib/security/attachments";
import { LeadCreateInputSchema, type LeadDraft } from "@/types/lead";

export interface ToolExecutionContext {
  conversationId: string;
  draft: LeadDraft;
}

export interface ToolExecutionResult {
  /** Serialized back to the model as the tool_result content. */
  output: unknown;
  updatedDraft?: LeadDraft;
  leadCreated?: { leadId: string; leadNumber: string };
  humanContactRequested?: boolean;
}

/**
 * The single dispatch point for every action the model can request. Each
 * branch re-validates the model's (untrusted) JSON input against its own
 * zod schema before doing anything — the model's tool-use request is never
 * trusted just because it parses as JSON matching the expected shape.
 */
export async function executeTool(
  name: ToolName,
  rawInput: unknown,
  ctx: ToolExecutionContext,
): Promise<ToolExecutionResult> {
  switch (name) {
    case "searchKnowledgeBase": {
      const input = SearchKnowledgeBaseInputSchema.parse(rawInput);
      const results = searchKnowledgeBase(input.query, 3);
      return {
        output: results.length
          ? results.map((r) => ({ title: r.doc.title, content: r.doc.content }))
          : { found: false },
      };
    }

    case "updateLeadDraft": {
      const input = UpdateLeadDraftInputSchema.parse(rawInput);
      const updatedDraft: LeadDraft = { ...ctx.draft, ...input.patch };
      return { output: { ok: true }, updatedDraft };
    }

    case "createLead": {
      CreateLeadToolInputSchema.parse(rawInput); // only checks `confirmed: true`

      const candidate = {
        ...ctx.draft,
        source: "agent" as const,
        conversationId: ctx.conversationId,
        consentAccepted: true as const,
      };
      const parsed = LeadCreateInputSchema.safeParse(candidate);
      if (!parsed.success) {
        return {
          output: {
            ok: false,
            error: "incomplete_draft",
            message: parsed.error.issues[0]?.message ?? "Brakuje danych do utworzenia zgłoszenia.",
          },
        };
      }

      const lead = await createLead(parsed.data);
      return {
        output: { ok: true, leadId: lead.leadId, leadNumber: lead.leadNumber },
        leadCreated: { leadId: lead.leadId, leadNumber: lead.leadNumber },
      };
    }

    case "sendLeadNotification": {
      const input = SendLeadNotificationInputSchema.parse(rawInput);
      const lead = await leadStore.getById(input.leadId);
      if (!lead) return { output: { ok: false, error: "not_found" } };
      const result = await sendLeadNotification(lead);
      return { output: result };
    }

    case "requestHumanContact": {
      RequestHumanContactInputSchema.parse(rawInput);
      return { output: { ok: true }, humanContactRequested: true };
    }

    case "uploadLeadAttachment": {
      const input = UploadLeadAttachmentInputSchema.parse(rawInput);
      const validation = validateAttachment({ name: input.fileName, size: input.size });
      if (!validation.ok) {
        return { output: { ok: false, error: validation.error } };
      }
      const updatedDraft: LeadDraft = {
        ...ctx.draft,
        attachments: [...(ctx.draft.attachments ?? []), { name: input.fileName, size: input.size }],
      };
      return { output: { ok: true }, updatedDraft };
    }

    default: {
      const exhaustiveCheck: never = name;
      throw new Error(`Unknown tool: ${String(exhaustiveCheck)}`);
    }
  }
}
