import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limiter";
import { validateAttachment } from "@/lib/security/attachments";
import { saveStagedAttachment } from "@/lib/attachments/storage";

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_CHAT_WIDGET_ENABLED === "false") {
    return NextResponse.json({ error: "Agent wyłączony." }, { status: 404 });
  }

  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  const rateLimit = checkRateLimit(`attachment:${getClientKey(request)}`, {
    max: 20,
    windowMs: 5 * 60 * 1000,
  });
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Zbyt wiele przesłanych plików. Spróbuj ponownie za chwilę." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rateLimit.retryAfterMs ?? 0) / 1000)) } },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const conversationId = formData.get("conversationId");
  const file = formData.get("file");
  if (typeof conversationId !== "string" || !conversationId || !(file instanceof File)) {
    return NextResponse.json({ error: "Brak pliku lub identyfikatora rozmowy." }, { status: 422 });
  }

  const validation = validateAttachment({ name: file.name, size: file.size });
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 422 });
  }

  try {
    const attachment = await saveStagedAttachment(conversationId, file);
    return NextResponse.json({ ok: true, attachment });
  } catch (err) {
    console.error("[agent/attachment] failed to store file:", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "Nie udało się zapisać pliku. Spróbuj ponownie." },
      { status: 500 },
    );
  }
}
