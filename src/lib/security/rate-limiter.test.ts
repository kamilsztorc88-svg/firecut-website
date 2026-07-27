import { describe, it, expect, beforeEach, vi } from "vitest";
import { checkRateLimit, resetRateLimiter } from "./rate-limiter";

beforeEach(() => {
  resetRateLimiter();
  vi.useRealTimers();
});

describe("checkRateLimit", () => {
  it("allows requests under the limit", () => {
    const result = checkRateLimit("user-a", { max: 3, windowMs: 1000 });
    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(2);
  });

  it("blocks requests once the max is exceeded within the window", () => {
    checkRateLimit("user-b", { max: 2, windowMs: 60_000 });
    checkRateLimit("user-b", { max: 2, windowMs: 60_000 });
    const third = checkRateLimit("user-b", { max: 2, windowMs: 60_000 });
    expect(third.allowed).toBe(false);
    expect(third.retryAfterMs).toBeGreaterThan(0);
  });

  it("keeps independent keys from interfering with each other", () => {
    checkRateLimit("user-c", { max: 1, windowMs: 60_000 });
    const blocked = checkRateLimit("user-c", { max: 1, windowMs: 60_000 });
    const other = checkRateLimit("user-d", { max: 1, windowMs: 60_000 });
    expect(blocked.allowed).toBe(false);
    expect(other.allowed).toBe(true);
  });

  it("resets the window after it expires", async () => {
    checkRateLimit("user-e", { max: 1, windowMs: 30 });
    const blocked = checkRateLimit("user-e", { max: 1, windowMs: 30 });
    expect(blocked.allowed).toBe(false);

    await new Promise((resolve) => setTimeout(resolve, 40));

    const afterWindow = checkRateLimit("user-e", { max: 1, windowMs: 30 });
    expect(afterWindow.allowed).toBe(true);
  });
});
