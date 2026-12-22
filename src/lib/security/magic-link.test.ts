import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { createMagicLinkToken, verifyMagicLinkToken, MAGIC_LINK_TTL_MS } from "./magic-link";

const ORIGINAL_ENV = { ...process.env };

beforeEach(() => {
  process.env.ADMIN_ACCESS_TOKEN = "test-secret";
  process.env.LEAD_NOTIFICATION_EMAIL = "biuro@bauenergy.pl";
  delete process.env.ADMIN_ALLOWED_EMAILS;
});

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("magic link token", () => {
  it("round-trips for an allowed address (case-insensitive)", () => {
    const token = createMagicLinkToken("Biuro@BauEnergy.pl")!;
    expect(verifyMagicLinkToken(token)).toEqual({ email: "biuro@bauenergy.pl" });
  });

  it("rejects an expired token", () => {
    const token = createMagicLinkToken("biuro@bauenergy.pl", 1000)!;
    expect(verifyMagicLinkToken(token, 1000 + MAGIC_LINK_TTL_MS + 1)).toBeNull();
  });

  it("rejects a tampered token", () => {
    const token = createMagicLinkToken("biuro@bauenergy.pl")!;
    const [payload, sig] = token.split(".");
    const forged = Buffer.from(JSON.stringify({ e: "evil@example.com", x: Date.now() + 1e9 })).toString("base64url");
    expect(verifyMagicLinkToken(`${forged}.${sig}`)).toBeNull();
    expect(verifyMagicLinkToken(`${payload}.AAAA`)).toBeNull();
  });

  it("rejects a token signed with a different secret", () => {
    const token = createMagicLinkToken("biuro@bauenergy.pl")!;
    process.env.ADMIN_ACCESS_TOKEN = "other-secret";
    expect(verifyMagicLinkToken(token)).toBeNull();
  });

  it("rejects an address that is no longer allowed", () => {
    const token = createMagicLinkToken("biuro@bauenergy.pl")!;
    process.env.LEAD_NOTIFICATION_EMAIL = "someone@else.pl";
    expect(verifyMagicLinkToken(token)).toBeNull();
  });

  it("returns null when no secret is configured", () => {
    delete process.env.ADMIN_ACCESS_TOKEN;
    expect(createMagicLinkToken("biuro@bauenergy.pl")).toBeNull();
  });
});
