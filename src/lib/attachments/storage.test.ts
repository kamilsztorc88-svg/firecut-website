import { describe, it, expect, beforeEach, vi } from "vitest";

// In-memory stand-in for Vercel Blob storage — see src/lib/leads/store.test.ts
// for the same pattern with more detail.
const blobStore = vi.hoisted(() => new Map<string, Buffer>());

vi.mock("@vercel/blob", () => ({
  put: vi.fn(async (pathname: string, body: Buffer) => {
    blobStore.set(pathname, body);
    return { url: `https://blob.test/${pathname}`, pathname };
  }),
}));

const { saveStagedAttachment } = await import("./storage");

beforeEach(() => {
  blobStore.clear();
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
  it("writes the file under a per-conversation blob path and returns a reference", async () => {
    const ref = await saveStagedAttachment("conv-1", fakeFile("schemat.pdf", "hello world"));

    expect(ref.name).toBe("schemat.pdf");
    expect(ref.size).toBe(11);
    expect(ref.type).toBe("application/pdf");
    expect(ref.storedPath).toContain("attachments/conv-1/");

    const pathname = ref.storedPath.replace("https://blob.test/", "");
    expect(blobStore.get(pathname)?.toString("utf-8")).toBe("hello world");
  });

  it("gives each upload a unique blob path even for the same original file name", async () => {
    const first = await saveStagedAttachment("conv-1", fakeFile("schemat.pdf", "a"));
    const second = await saveStagedAttachment("conv-1", fakeFile("schemat.pdf", "b"));
    expect(first.storedPath).not.toBe(second.storedPath);
  });

  it("strips path-traversal characters from conversationId so the blob path stays under attachments/", async () => {
    const ref = await saveStagedAttachment("../../etc", fakeFile("a.pdf", "x"));
    expect(ref.storedPath).toContain("attachments/etc/");
    expect(ref.storedPath).not.toContain("..");
  });

  it("rejects a conversationId that sanitizes down to nothing", async () => {
    await expect(saveStagedAttachment("../../", fakeFile("a.pdf", "x"))).rejects.toThrow();
  });
});
