import { describe, it, expect, beforeEach, afterAll, vi } from "vitest";
import { promises as fs } from "fs";
import path from "path";
import os from "os";

const tempDir = path.join(os.tmpdir(), `fire-cut-attachments-test-${process.pid}`);

beforeEach(async () => {
  vi.resetModules();
  process.env.LEADS_DATA_DIR = tempDir;
  await fs.rm(tempDir, { recursive: true, force: true });
});

afterAll(async () => {
  await fs.rm(tempDir, { recursive: true, force: true });
  delete process.env.LEADS_DATA_DIR;
});

function fakeFile(name: string, content: string, type = "application/pdf") {
  const bytes = Buffer.from(content, "utf-8");
  return {
    name,
    size: bytes.byteLength,
    type,
    arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
  };
}

describe("saveStagedAttachment", () => {
  it("writes the file under a per-conversation folder and returns a reference", async () => {
    const { saveStagedAttachment } = await import("./storage");
    const ref = await saveStagedAttachment("conv-1", fakeFile("schemat.pdf", "hello world"));

    expect(ref.name).toBe("schemat.pdf");
    expect(ref.size).toBe(11);
    expect(ref.type).toBe("application/pdf");
    expect(ref.storedPath).toContain(path.join("attachments", "conv-1"));

    const written = await fs.readFile(ref.storedPath, "utf-8");
    expect(written).toBe("hello world");
  });

  it("gives each upload a unique stored name even for the same original file name", async () => {
    const { saveStagedAttachment } = await import("./storage");
    const first = await saveStagedAttachment("conv-1", fakeFile("schemat.pdf", "a"));
    const second = await saveStagedAttachment("conv-1", fakeFile("schemat.pdf", "b"));
    expect(first.storedPath).not.toBe(second.storedPath);
  });

  it("strips path-traversal characters from conversationId so the file stays under the attachments dir", async () => {
    const { saveStagedAttachment } = await import("./storage");
    const ref = await saveStagedAttachment("../../etc", fakeFile("a.pdf", "x"));
    const attachmentsRoot = path.join(tempDir, "attachments");
    const relative = path.relative(attachmentsRoot, ref.storedPath);
    expect(relative.startsWith("..")).toBe(false);
    expect(path.isAbsolute(relative)).toBe(false);
  });

  it("rejects a conversationId that sanitizes down to nothing", async () => {
    const { saveStagedAttachment } = await import("./storage");
    await expect(saveStagedAttachment("../../", fakeFile("a.pdf", "x"))).rejects.toThrow();
  });
});
