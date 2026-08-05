import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { isValidAdminToken, isValidAdminSessionCookie, hashToken } from "./admin-auth";

const ORIGINAL_ENV = { ...process.env };

beforeEach(() => {
  process.env.ADMIN_ACCESS_TOKEN = "correct-horse-battery-staple";
});

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("isValidAdminToken", () => {
  it("accepts the correct token", () => {
    expect(isValidAdminToken("correct-horse-battery-staple")).toBe(true);
  });

  it("rejects an incorrect token", () => {
    expect(isValidAdminToken("wrong-token")).toBe(false);
  });

  it("rejects when no token is configured", () => {
    delete process.env.ADMIN_ACCESS_TOKEN;
    expect(isValidAdminToken("anything")).toBe(false);
  });
});

describe("isValidAdminSessionCookie", () => {
  it("accepts the hash of the correct token", () => {
    const hash = hashToken("correct-horse-battery-staple");
    expect(isValidAdminSessionCookie(hash)).toBe(true);
  });

  it("rejects an arbitrary cookie value", () => {
    expect(isValidAdminSessionCookie("not-a-real-hash")).toBe(false);
  });

  it("rejects an undefined cookie value", () => {
    expect(isValidAdminSessionCookie(undefined)).toBe(false);
  });
});
