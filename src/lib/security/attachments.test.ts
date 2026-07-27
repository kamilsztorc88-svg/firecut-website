import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { validateAttachment } from "./attachments";

const ORIGINAL_ENV = { ...process.env };

beforeEach(() => {
  process.env.MAX_ATTACHMENT_SIZE_MB = "5";
  process.env.ALLOWED_ATTACHMENT_TYPES = ".pdf,.jpg,.jpeg,.png,.docx,.dwg";
});

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("validateAttachment", () => {
  it("accepts an allowed type within the size limit", () => {
    const result = validateAttachment({ name: "schemat.pdf", size: 1024 * 1024 });
    expect(result.ok).toBe(true);
  });

  it("rejects a file over the size limit", () => {
    const result = validateAttachment({ name: "duzy.pdf", size: 10 * 1024 * 1024 });
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/rozmiar/);
  });

  it("rejects a disallowed file type", () => {
    const result = validateAttachment({ name: "skrypt.exe", size: 1024 });
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/Niedozwolony typ/);
  });

  it("rejects a file with no extension", () => {
    const result = validateAttachment({ name: "bezrozszerzenia", size: 1024 });
    expect(result.ok).toBe(false);
  });

  it("respects a custom ALLOWED_ATTACHMENT_TYPES configuration", () => {
    process.env.ALLOWED_ATTACHMENT_TYPES = ".png";
    const result = validateAttachment({ name: "zdjecie.jpg", size: 1024 });
    expect(result.ok).toBe(false);
  });
});
