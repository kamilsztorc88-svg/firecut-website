import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidAdminToken, hashToken, ADMIN_SESSION_COOKIE } from "@/lib/security/admin-auth";
import { isSameOriginRequest } from "@/lib/security/origin-check";
import { checkRateLimit } from "@/lib/security/rate-limiter";

const BodySchema = z.object({ token: z.string().min(1).max(200) });

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe źródło żądania." }, { status: 403 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  const rateLimit = checkRateLimit(`admin-login:${ip}`, { max: 10, windowMs: 10 * 60 * 1000 });
  if (!rateLimit.allowed) {
    return NextResponse.json({ ok: false, error: "Zbyt wiele prób. Spróbuj później." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(json);
  if (!parsed.success || !isValidAdminToken(parsed.data.token)) {
    return NextResponse.json({ ok: false, error: "Nieprawidłowy token dostępu." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_SESSION_COOKIE, hashToken(parsed.data.token), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return response;
}
