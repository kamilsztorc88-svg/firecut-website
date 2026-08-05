import { describe, it, expect, beforeEach, vi } from "vitest";
import type { LeadDraft } from "@/types/lead";

// In-memory stand-in for Vercel Blob storage — see src/lib/leads/store.test.ts
// for the same pattern with more detail.
const blobStore = vi.hoisted(() => new Map<string, string>());

vi.mock("@vercel/blob", () => ({
  put: vi.fn(async (pathname: string, body: string) => {
    blobStore.set(pathname, body);
    return { url: `https://blob.test/${pathname}` };
  }),
  get: vi.fn(async (pathname: string) => {
    const body = blobStore.get(pathname);
    if (body === undefined) return null;
    return {
      statusCode: 200,
      stream: new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(body));
          controller.close();
        },
      }),
      headers: new Headers(),
      blob: { contentType: "application/json", size: body.length },
    };
  }),
}));

const emptyDraft: LeadDraft = {};

const completeDraft: LeadDraft = {
  customerName: "Jan Testowy",
  investmentLocation: "Warszawa",
  email: "jan@example.com",
};

beforeEach(() => {
  vi.resetModules();
  blobStore.clear();
});

describe("executeTool: searchKnowledgeBase", () => {
  it("returns results for a known topic", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "searchKnowledgeBase",
      { query: "certyfikacja" },
      { conversationId: "c1", draft: emptyDraft },
    );
    expect(Array.isArray(result.output)).toBe(true);
  });

  it("returns found:false for gibberish query", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "searchKnowledgeBase",
      { query: "zzzqqqxxx-nieistniejace-haslo" },
      { conversationId: "c1", draft: emptyDraft },
    );
    expect(result.output).toEqual({ found: false });
  });
});

describe("executeTool: updateLeadDraft", () => {
  it("merges the patch into the existing draft", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "updateLeadDraft",
      { patch: { buildingType: "Hala produkcyjna" } },
      { conversationId: "c1", draft: { customerName: "Jan" } },
    );
    expect(result.updatedDraft).toEqual({ customerName: "Jan", buildingType: "Hala produkcyjna" });
  });
});

describe("executeTool: createLead", () => {
  it("throws when the model didn't pass confirmed=true", async () => {
    const { executeTool } = await import("./tool-handlers");
    await expect(
      executeTool("createLead", {}, { conversationId: "c1", draft: completeDraft }),
    ).rejects.toThrow();
  });

  it("returns incomplete_draft when confirmed but the draft lacks required fields", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "createLead",
      { confirmed: true },
      { conversationId: "c1", draft: emptyDraft },
    );
    expect(result.output).toMatchObject({ ok: false, error: "incomplete_draft" });
    expect(result.leadCreated).toBeUndefined();
  });

  it("creates a real lead when confirmed and the draft is complete", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "createLead",
      { confirmed: true },
      { conversationId: "conv-42", draft: completeDraft },
    );
    expect(result.output).toMatchObject({ ok: true });
    expect(result.leadCreated?.leadId).toBeTruthy();

    const { jsonLeadStore } = await import("@/lib/leads/json-store");
    const stored = await jsonLeadStore.getById(result.leadCreated!.leadId);
    expect(stored?.source).toBe("agent");
    expect(stored?.conversationId).toBe("conv-42");
  });
});

describe("executeTool: requestHumanContact", () => {
  it("flags humanContactRequested", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "requestHumanContact",
      { reason: "chce rozmawiać z człowiekiem" },
      { conversationId: "c1", draft: emptyDraft },
    );
    expect(result.humanContactRequested).toBe(true);
  });
});

describe("executeTool: uploadLeadAttachment", () => {
  it("adds a valid attachment to the draft", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "uploadLeadAttachment",
      { draftId: "d1", fileName: "schemat.pdf", size: 1024 },
      { conversationId: "c1", draft: emptyDraft },
    );
    expect(result.output).toEqual({ ok: true });
    expect(result.updatedDraft?.attachments).toEqual([{ name: "schemat.pdf", size: 1024 }]);
  });

  it("rejects a disallowed file type", async () => {
    const { executeTool } = await import("./tool-handlers");
    const result = await executeTool(
      "uploadLeadAttachment",
      { draftId: "d1", fileName: "virus.exe", size: 1024 },
      { conversationId: "c1", draft: emptyDraft },
    );
    expect(result.output).toMatchObject({ ok: false });
    expect(result.updatedDraft).toBeUndefined();
  });
});
