import { describe, it, expect, beforeEach, afterAll, vi } from "vitest";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import type { LeadDraft } from "@/types/lead";

const tempDir = path.join(os.tmpdir(), `fire-cut-tool-handlers-test-${process.pid}`);

const emptyDraft: LeadDraft = {};

const completeDraft: LeadDraft = {
  customerName: "Jan Testowy",
  investmentLocation: "Warszawa",
  email: "jan@example.com",
};

beforeEach(async () => {
  vi.resetModules();
  process.env.LEADS_DATA_DIR = tempDir;
  await fs.rm(tempDir, { recursive: true, force: true });
});

afterAll(async () => {
  await fs.rm(tempDir, { recursive: true, force: true });
  delete process.env.LEADS_DATA_DIR;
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
