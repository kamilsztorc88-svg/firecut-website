import Anthropic from "@anthropic-ai/sdk";
import { getAnthropicClient, getModelName } from "./provider";
import { SYSTEM_PROMPT } from "./system-prompt";
import { ANTHROPIC_TOOL_DEFINITIONS, type ToolName } from "./tools";
import { executeTool } from "./tool-handlers";
import { wrapUserMessageForModel } from "@/lib/security/prompt-guard";
import type { AgentTurnRequest, AgentTurnResult, ConversationStage } from "./agent-types";
import type { LeadDraft } from "@/types/lead";

const MAX_TOOL_ITERATIONS = 4;
const MAX_TOKENS = 1024;

/**
 * The live, Anthropic-backed counterpart to lib/ai/mock/mock-agent.ts — same
 * call signature, so /api/agent/message needs only a one-line branch on
 * AI_AGENT_MODE. The model can only ever act through the six fixed,
 * server-validated tools in tool-handlers.ts; this loop never executes
 * anything the model says beyond dispatching those exact tool calls.
 */
export async function runLiveTurn(
  request: AgentTurnRequest & { confirmed?: boolean },
): Promise<AgentTurnResult> {
  const client = getAnthropicClient();
  const model = getModelName();

  const messages: Anthropic.Messages.MessageParam[] = request.history.map((m) => ({
    role: m.role,
    content: m.text,
  }));

  messages.push({
    role: "user",
    content: request.userMessage
      ? wrapUserMessageForModel(request.userMessage)
      : "<start_conversation />",
  });

  let draft: LeadDraft = request.draft;
  let leadCreated: { leadId: string; leadNumber: string } | undefined;
  let humanContactRequested = false;
  let finalText = "";

  for (let iteration = 0; iteration < MAX_TOOL_ITERATIONS; iteration++) {
    const response = await client.messages.create({
      model,
      max_tokens: MAX_TOKENS,
      system: SYSTEM_PROMPT,
      tools: ANTHROPIC_TOOL_DEFINITIONS as unknown as Anthropic.Messages.Tool[],
      messages,
    });

    messages.push({ role: "assistant", content: response.content });

    const textParts = response.content
      .filter((block): block is Anthropic.Messages.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("\n")
      .trim();
    if (textParts) finalText = textParts;

    const toolUseBlocks = response.content.filter(
      (block): block is Anthropic.Messages.ToolUseBlock => block.type === "tool_use",
    );

    if (toolUseBlocks.length === 0) break;

    const toolResults: Anthropic.Messages.ToolResultBlockParam[] = [];
    for (const block of toolUseBlocks) {
      try {
        const result = await executeTool(block.name as ToolName, block.input, {
          conversationId: request.conversationId,
          draft,
        });
        if (result.updatedDraft) draft = result.updatedDraft;
        if (result.leadCreated) leadCreated = result.leadCreated;
        if (result.humanContactRequested) humanContactRequested = true;

        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: JSON.stringify(result.output),
        });
      } catch (err) {
        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: JSON.stringify({
            ok: false,
            error: err instanceof Error ? err.message : "tool_execution_failed",
          }),
          is_error: true,
        });
      }
    }

    messages.push({ role: "user", content: toolResults });

    if (response.stop_reason !== "tool_use") break;
  }

  let stage: ConversationStage = "collecting";
  if (leadCreated) stage = "created";
  else if (humanContactRequested) stage = "human_requested";

  return {
    message: finalText || "Przepraszam, wystąpił problem z wygenerowaniem odpowiedzi. Spróbuj ponownie.",
    quickReplies: [],
    draft,
    stage,
    lead: leadCreated,
  };
}
