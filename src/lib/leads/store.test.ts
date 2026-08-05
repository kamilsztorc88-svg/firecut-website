import { describe, it, expect, beforeEach, afterAll, vi } from "vitest";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import type { LeadCreateInput } from "@/types/lead";

const tempDir = path.join(os.tmpdir(), `fire-cut-leads-test-${process.pid}`);

beforeEach(async () => {
  vi.resetModules();
  process.env.LEADS_DATA_DIR = tempDir;
  await fs.rm(tempDir, { recursive: true, force: true });
});

afterAll(async () => {
  await fs.rm(tempDir, { recursive: true, force: true });
  delete process.env.LEADS_DATA_DIR;
});

const baseInput: LeadCreateInput = {
  source: "form",
  customerName: "Jan Testowy",
  investmentLocation: "Warszawa",
  email: "jan@example.com",
  consentAccepted: true,
};

describe("jsonLeadStore", () => {
  it("creates a lead with an assigned id, lead number, timestamp and default status", async () => {
    const { jsonLeadStore } = await import("./json-store");
    const lead = await jsonLeadStore.create(baseInput);

    expect(lead.leadId).toBeTruthy();
    expect(lead.leadNumber).toMatch(/^FC-\d{4}-\d{6}$/);
    expect(lead.createdAt).toBeTruthy();
    expect(lead.leadStatus).toBe("nowe");
    expect(lead.customerName).toBe("Jan Testowy");
  });

  it("assigns sequentially increasing lead numbers", async () => {
    const { jsonLeadStore } = await import("./json-store");
    const first = await jsonLeadStore.create(baseInput);
    const second = await jsonLeadStore.create(baseInput);
    expect(second.leadNumber).not.toBe(first.leadNumber);

    const firstSeq = Number(first.leadNumber.split("-")[2]);
    const secondSeq = Number(second.leadNumber.split("-")[2]);
    expect(secondSeq).toBe(firstSeq + 1);
  });

  it("lists leads filtered by source and status", async () => {
    const { jsonLeadStore } = await import("./json-store");
    await jsonLeadStore.create(baseInput);
    await jsonLeadStore.create({ ...baseInput, source: "agent", conversationId: "conv-1" });

    const formLeads = await jsonLeadStore.list({ source: "form" });
    const agentLeads = await jsonLeadStore.list({ source: "agent" });
    expect(formLeads).toHaveLength(1);
    expect(agentLeads).toHaveLength(1);
    expect(agentLeads[0].conversationId).toBe("conv-1");

    const newLeads = await jsonLeadStore.list({ status: "nowe" });
    expect(newLeads).toHaveLength(2);
  });

  it("updates lead status and persists it", async () => {
    const { jsonLeadStore } = await import("./json-store");
    const created = await jsonLeadStore.create(baseInput);
    const updated = await jsonLeadStore.updateStatus(created.leadId, "do kontaktu");
    expect(updated.leadStatus).toBe("do kontaktu");

    const fetched = await jsonLeadStore.getById(created.leadId);
    expect(fetched?.leadStatus).toBe("do kontaktu");
  });

  it("handles concurrent creates without clobbering entries (serialized writes)", async () => {
    const { jsonLeadStore } = await import("./json-store");
    const results = await Promise.all(
      Array.from({ length: 10 }, () => jsonLeadStore.create(baseInput)),
    );
    const leadNumbers = new Set(results.map((r) => r.leadNumber));
    expect(leadNumbers.size).toBe(10);

    const all = await jsonLeadStore.list();
    expect(all).toHaveLength(10);
  });

  it("rejects creation without required contact method", async () => {
    const { jsonLeadStore } = await import("./json-store");
    await expect(
      jsonLeadStore.create({
        source: "form",
        customerName: "Brak Kontaktu",
        investmentLocation: "Kraków",
        consentAccepted: true,
      }),
    ).rejects.toThrow();
  });

  it("rejects creation without accepted consent", async () => {
    const { jsonLeadStore } = await import("./json-store");
    await expect(
      jsonLeadStore.create({
        ...baseInput,
        consentAccepted: false as unknown as true,
      }),
    ).rejects.toThrow();
  });
});
