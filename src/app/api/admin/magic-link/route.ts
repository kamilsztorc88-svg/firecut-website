import { NextResponse } from "next/server";
import { z } from "zod";
import { createMagicLinkToken, isAllowedAdminEmail } from "@/lib/security/magic-link";
import { sendAdminLoginLink } from "@/lib/email/send-admin-login-link";
import { isSameOriginRequest } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limiter";

const BodySchema = z.object({ email: z.string().trim().email().max(200) });

// Same response whether or not the address is allowed, so the form can't be
// used to discover which addresses have admin access.
const GENERIC_OK = { ok: true, message: "Jeśli adres ma dostęp, wysłaliśmy na niego link do logowania." };

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!checkRateLimit(`admin-magic:${ip}`, { max: 5, windowMs: 10 * 60 * 1000 }).allowed) {
    return NextResponse.json({ ok: false, error: "Zbyt wiele prób. Spróbuj później." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Podaj poprawny adres e-mail." }, { status: 422 });
  }

  const email = parsed.data.email;
  if (!isAllowedAdminEmail(email)) return NextResponse.json(GENERIC_OK);

  const token = createMagicLinkToken(email);
  if (!token) return NextResponse.json(GENERIC_OK);

  const link = `${new URL(request.url).origin}/api/admin/magic-link/verify?t=${encodeURIComponent(token)}`;
  await sendAdminLoginLink(email, link);
  return NextResponse.json(GENERIC_OK);
}
