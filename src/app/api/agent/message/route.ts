import { NextResponse } from "next/server";
import { z } from "zod";
import { LeadDraftSchema } from "@/types/lead";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import { guardUserMessage } from "@/lib/security/prompt-guard";
import { isSameOriginRequest } from "@/lib/security/origin-check";
import { runMockTurn } from "@/lib/ai/mock/mock-agent";
import { runLiveTurn } from "@/lib/ai/agent-loop";

const RequestSchema = z.object({
  conversationId: z.string().min(1).max(100),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        text: z.string().max(4000),
      }),
    )
    .max(60),
  draft: LeadDraftSchema,
  userMessage: z.string().max(4000),
  confirmed: z.boolean().optional(),
  honeypot: z.string().optional(),
});

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  return ip;
}

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_CHAT_WIDGET_ENABLED === "false") {
    return NextResponse.json({ error: "Agent wyłączony." }, { status: 404 });
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const parsed = RequestSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Nieprawidłowe dane wejściowe." }, { status: 422 });
  }
  const body = parsed.data;

  // Honeypot: real users never fill this hidden field.
  if (body.honeypot) {
    return NextResponse.json({
      message: "Dziękujemy.",
      quickReplies: [],
      draft: body.draft,
      stage: "cancelled",
    });
  }

  const rateLimitKey = `${getClientKey(request)}:${body.conversationId}`;
  const rateLimit = checkRateLimit(rateLimitKey, { max: 30, windowMs: 5 * 60 * 1000 });
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Zbyt wiele wiadomości. Spróbuj ponownie za chwilę." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rateLimit.retryAfterMs ?? 0) / 1000)) } },
    );
  }

  const guarded = guardUserMessage(body.userMessage);
  if (guarded.flaggedPatterns.length > 0) {
    console.warn(
      `[agent] flagged pattern(s) in message for conversation ${body.conversationId}: ${guarded.flaggedPatterns.join(", ")}`,
    );
  }

  const mode = process.env.AI_AGENT_MODE === "live" ? "live" : "mock";

  const turnInput = {
    conversationId: body.conversationId,
    history: body.history,
    draft: body.draft,
    userMessage: guarded.text,
    confirmed: body.confirmed,
  };

  try {
    const result = mode === "live" ? await runLiveTurn(turnInput) : await runMockTurn(turnInput);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[agent] turn failed:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "Wystąpił błąd. Spróbuj ponownie lub skorzystaj z formularza kontaktowego." },
      { status: 500 },
    );
  }
}
