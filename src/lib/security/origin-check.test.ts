import { describe, it, expect } from "vitest";
import { isSameOriginRequest } from "./origin-check";

function requestWithHeaders(url: string, headers: Record<string, string>): Request {
  return new Request(url, { method: "POST", headers });
}

describe("isSameOriginRequest", () => {
  it("allows a matching Origin header", () => {
    const req = requestWithHeaders("https://firecut.pl/api/agent/message", {
      origin: "https://firecut.pl",
    });
    expect(isSameOriginRequest(req)).toBe(true);
  });

  it("rejects a mismatched Origin header", () => {
    const req = requestWithHeaders("https://firecut.pl/api/agent/message", {
      origin: "https://evil.example",
    });
    expect(isSameOriginRequest(req)).toBe(false);
  });

  it("falls back to Referer when Origin is absent", () => {
    const req = requestWithHeaders("https://firecut.pl/api/agent/message", {
      referer: "https://firecut.pl/kontakt",
    });
    expect(isSameOriginRequest(req)).toBe(true);
  });

  it("rejects a mismatched Referer when Origin is absent", () => {
    const req = requestWithHeaders("https://firecut.pl/api/agent/message", {
      referer: "https://evil.example/x",
    });
    expect(isSameOriginRequest(req)).toBe(false);
  });

  it("allows the request when neither header is present", () => {
    const req = requestWithHeaders("https://firecut.pl/api/agent/message", {});
    expect(isSameOriginRequest(req)).toBe(true);
  });

  it("works correctly against a local dev origin, independent of any configured production URL", () => {
    const req = requestWithHeaders("http://localhost:3000/api/agent/message", {
      origin: "http://localhost:3000",
    });
    expect(isSameOriginRequest(req)).toBe(true);
  });
});
