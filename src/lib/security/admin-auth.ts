import { createHash, timingSafeEqual } from "crypto";

/**
 * Minimal shared-secret gate for /admin — NOT a real auth system (no
 * accounts, no roles, no password reset). Sufficient to keep lead PII off
 * the open internet while the feature is new; swap for real auth
 * (NextAuth or similar) before this holds meaningfully sensitive data at
 * scale. See admin/layout.tsx and admin/login for where this is used.
 */
export const ADMIN_SESSION_COOKIE = "fc_admin_session";

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/** Checks a token entered at /admin/login against ADMIN_ACCESS_TOKEN. */
export function isValidAdminToken(candidate: string): boolean {
  const expected = process.env.ADMIN_ACCESS_TOKEN;
  if (!expected || !candidate) return false;
  return timingSafeStringEqual(hashToken(candidate), hashToken(expected));
}

/** Checks the session cookie value set after a successful login. */
export function isValidAdminSessionCookie(cookieValue: string | undefined): boolean {
  const expected = process.env.ADMIN_ACCESS_TOKEN;
  if (!expected || !cookieValue) return false;
  return timingSafeStringEqual(cookieValue, hashToken(expected));
}
