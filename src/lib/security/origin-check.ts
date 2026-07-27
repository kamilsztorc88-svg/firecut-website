/**
 * Best-effort CSRF mitigation for same-origin Next.js Route Handlers: reject
 * state-changing requests whose Origin/Referer clearly point at a different
 * site than the one actually serving the request. Comparing against the
 * request's own URL (rather than a configured site URL) means this works
 * correctly in local dev (localhost:PORT) and production alike, with no env
 * var to keep in sync. If neither header is present at all, the request is
 * allowed through (some legitimate same-origin calls omit both) — this is a
 * defense-in-depth layer, not a complete CSRF solution; admin routes
 * additionally require the ADMIN_ACCESS_TOKEN session cookie (see
 * admin-auth.ts) as the primary guard for state-changing admin actions.
 */
export function isSameOriginRequest(request: Request): boolean {
  const requestOrigin = new URL(request.url).origin;

  const origin = request.headers.get("origin");
  if (origin) return origin === requestOrigin;

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).origin === requestOrigin;
    } catch {
      return false;
    }
  }

  return true;
}
