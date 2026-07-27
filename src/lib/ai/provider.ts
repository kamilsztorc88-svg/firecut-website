import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

/**
 * Lazily constructs the Anthropic client from env vars — never imported by
 * any client component, so AI_API_KEY never reaches the browser bundle.
 * Throws clearly if misconfigured rather than silently falling back, so a
 * missing key in `live` mode fails loudly instead of pretending to work.
 */
export function getAnthropicClient(): Anthropic {
  if (client) return client;

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    throw new Error("AI_API_KEY is not configured — cannot use AI_AGENT_MODE=live.");
  }

  client = new Anthropic({ apiKey });
  return client;
}

/** Model name is always read from env — never hardcoded, per spec. */
export function getModelName(): string {
  const model = process.env.AI_MODEL;
  if (!model) {
    throw new Error("AI_MODEL is not configured — cannot use AI_AGENT_MODE=live.");
  }
  return model;
}
