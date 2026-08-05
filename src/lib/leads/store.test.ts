import { describe, it, expect, beforeEach, vi } from "vitest";
import type { LeadCreateInput } from "@/types/lead";

// In-memory stand-in for Vercel Blob storage so tests never hit the network
// or need a real BLOB_READ_WRITE_TOKEN. vi.hoisted lets this Map be shared
// between the mock factory (hoisted above imports) and the test body.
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

const { jsonLeadStore } = await import("./json-store");

beforeEach(() => {
  blobStore.clear();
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
    const lead = await jsonLeadStore.create(baseInput);

    expect(lead.leadId).toBeTruthy();
    expect(lead.leadNumber).toMatch(/^FC-\d{4}-\d{6}$/);
    expect(lead.createdAt).toBeTruthy();
    expect(lead.leadStatus).toBe("nowe");
    expect(lead.customerName).toBe("Jan Testowy");
  });

  it("assigns sequentially increasing lead numbers", async () => {
    const first = await jsonLeadStore.create(baseInput);
    const second = await jsonLeadStore.create(baseInput);
    expect(second.leadNumber).not.toBe(first.leadNumber);

    const firstSeq = Number(first.leadNumber.split("-")[2]);
    const secondSeq = Number(second.leadNumber.split("-")[2]);
    expect(secondSeq).toBe(firstSeq + 1);
  });

  it("lists leads filtered by source and status", async () => {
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
    const created = await jsonLeadStore.create(baseInput);
    const updated = await jsonLeadStore.updateStatus(created.leadId, "do kontaktu");
    expect(updated.leadStatus).toBe("do kontaktu");

    const fetched = await jsonLeadStore.getById(created.leadId);
    expect(fetched?.leadStatus).toBe("do kontaktu");
  });

  it("handles concurrent creates without clobbering entries (serialized writes)", async () => {
    const results = await Promise.all(
      Array.from({ length: 10 }, () => jsonLeadStore.create(baseInput)),
    );
    const leadNumbers = new Set(results.map((r) => r.leadNumber));
    expect(leadNumbers.size).toBe(10);

    const all = await jsonLeadStore.list();
    expect(all).toHaveLength(10);
  });

  it("rejects creation without required contact method", async () => {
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
    await expect(
      jsonLeadStore.create({
        ...baseInput,
        consentAccepted: false as unknown as true,
      }),
    ).rejects.toThrow();
  });
});
