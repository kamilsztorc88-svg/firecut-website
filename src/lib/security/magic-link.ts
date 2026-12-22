import { createHmac, timingSafeEqual } from "crypto";

/**
 * Stateless "magic link" login for /admin: a short-lived, HMAC-signed token
 * emailed to an allow-listed address. Signed with a key derived from
 * ADMIN_ACCESS_TOKEN, so no extra secret or database is needed. Redeeming a
 * link sets the same session cookie as the token login (see admin-auth.ts).
 */
export const MAGIC_LINK_TTL_MS = 15 * 60 * 1000;

function signingKey(): string | null {
  const secret = process.env.ADMIN_ACCESS_TOKEN;
  return secret ? `magic-link:${secret}` : null;
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

/** Addresses allowed to request a login link (ADMIN_ALLOWED_EMAILS, comma-separated; falls back to LEAD_NOTIFICATION_EMAIL). */
export function getAllowedAdminEmails(): string[] {
  const raw = process.env.ADMIN_ALLOWED_EMAILS || process.env.LEAD_NOTIFICATION_EMAIL || "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedAdminEmail(email: string): boolean {
  return getAllowedAdminEmails().includes(email.trim().toLowerCase());
}

export function createMagicLinkToken(email: string, now: number = Date.now()): string | null {
  const key = signingKey();
  if (!key) return null;
  const payload = Buffer.from(
    JSON.stringify({ e: email.trim().toLowerCase(), x: now + MAGIC_LINK_TTL_MS }),
  ).toString("base64url");
  return `${payload}.${sign(payload, key)}`;
}

export function verifyMagicLinkToken(token: string, now: number = Date.now()): { email: string } | null {
  const key = signingKey();
  if (!key || !token) return null;

  const [payload, signature, ...rest] = token.split(".");
  if (!payload || !signature || rest.length > 0) return null;

  const expected = Buffer.from(sign(payload, key));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { e?: unknown; x?: unknown };
    if (typeof data.e !== "string" || typeof data.x !== "number") return null;
    if (data.x < now) return null;
    if (!isAllowedAdminEmail(data.e)) return null;
    return { email: data.e };
  } catch {
    return null;
  }
}
