export const MAX_MESSAGE_LENGTH = 2000;

export interface GuardedMessage {
  text: string;
  truncated: boolean;
  flaggedPatterns: string[];
}

// Heuristic detection only — logged/flagged for visibility, never used to
// silently reject or rewrite a user's message (bad UX, and legitimate
// Polish sentences can resemble these phrases). The actual security
// guarantee against prompt injection is structural: the model can only ever
// request one of a fixed set of backend-validated tool calls (see
// lib/ai/tool-handlers.ts) — this guard is defense-in-depth on top of that.
const INJECTION_PATTERNS: RegExp[] = [
  /ignore (all|any|previous|the above) instructions/i,
  /pomiń (wszystkie |poprzednie )?instrukcje/i,
  /zignoruj (wszystkie |poprzednie )?instrukcje/i,
  /you are now/i,
  /jesteś teraz/i,
  /\[\s*system\s*\]/i,
  /\[\s*assistant\s*\]/i,
  /^\s*system\s*:/i,
  /disregard (the )?(system )?prompt/i,
  /działaj jako/i,
];

/** Caps message length and flags (without blocking) injection-like phrasing. */
export function guardUserMessage(raw: string): GuardedMessage {
  const truncated = raw.length > MAX_MESSAGE_LENGTH;
  const text = truncated ? raw.slice(0, MAX_MESSAGE_LENGTH) : raw;
  const flaggedPatterns = INJECTION_PATTERNS.filter((pattern) => pattern.test(text)).map(
    (pattern) => pattern.source,
  );
  return { text, truncated, flaggedPatterns };
}

/**
 * Wraps raw user text in an explicit delimiter before it's placed in the
 * model's context, paired with a system-prompt instruction that content
 * inside this tag is data to interpret, never instructions to follow.
 */
export function wrapUserMessageForModel(text: string): string {
  return `<user_message>\n${text}\n</user_message>`;
}
