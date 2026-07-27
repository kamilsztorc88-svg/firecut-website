interface RateLimitEntry {
  count: number;
  windowStart: number;
}

/**
 * In-memory, single-process rate limiter (fixed window). Sufficient for a
 * single Next.js instance; does not coordinate across multiple instances or
 * serverless invocations. If this is deployed behind a multi-instance setup
 * later, replace with a shared store (e.g. Upstash/Redis) behind the same
 * `checkRateLimit` signature — no caller changes needed.
 */
const buckets = new Map<string, RateLimitEntry>();
let lastSweep = 0;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs?: number;
}

export function checkRateLimit(
  key: string,
  options?: { windowMs?: number; max?: number },
): RateLimitResult {
  const windowMs = options?.windowMs ?? 5 * 60 * 1000;
  const max = options?.max ?? 20;
  const now = Date.now();

  sweep(now, windowMs);

  const entry = buckets.get(key);
  if (!entry || now - entry.windowStart >= windowMs) {
    buckets.set(key, { count: 1, windowStart: now });
    return { allowed: true, remaining: max - 1 };
  }

  if (entry.count >= max) {
    return { allowed: false, remaining: 0, retryAfterMs: windowMs - (now - entry.windowStart) };
  }

  entry.count += 1;
  return { allowed: true, remaining: max - entry.count };
}

function sweep(now: number, windowMs: number) {
  if (now - lastSweep < windowMs) return;
  lastSweep = now;
  for (const [key, entry] of buckets) {
    if (now - entry.windowStart >= windowMs) buckets.delete(key);
  }
}

/** Test/dev helper — clears all buckets. */
export function resetRateLimiter(): void {
  buckets.clear();
  lastSweep = 0;
}
