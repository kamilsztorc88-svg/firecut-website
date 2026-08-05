import { put, get } from "@vercel/blob";
import { randomUUID } from "crypto";
import {
  LeadSchema,
  LeadCreateInputSchema,
  type Lead,
  type LeadCreateInput,
  type LeadStatus,
} from "@/types/lead";
import type { LeadListFilter, LeadStore } from "./store";
import { formatLeadNumber } from "./lead-number";

// A single private JSON blob acts as the lead database. Vercel's serverless
// functions have no persistent local disk, so a filesystem-backed store
// (the previous implementation) silently fails to persist writes in
// production — this replaces it with Vercel Blob, read/written only with
// the server-side BLOB_READ_WRITE_TOKEN (never exposed to the browser).
const BLOB_PATHNAME = "leads/leads.json";

interface LeadsFile {
  counter: number;
  leads: Lead[];
}

// Serializes read-modify-write cycles within a single warm serverless
// instance so concurrent create/updateStatus calls landing on the same
// instance don't clobber each other. Does NOT coordinate across Vercel's
// horizontally-scaled instances — documented limitation (see README);
// a real database is the fix if/when traffic makes this a problem.
let writeQueue: Promise<unknown> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const result = writeQueue.then(fn, fn);
  writeQueue = result.then(
    () => undefined,
    () => undefined,
  );
  return result;
}

async function readLeadsFile(): Promise<LeadsFile> {
  try {
    const result = await get(BLOB_PATHNAME, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return { counter: 0, leads: [] };
    const raw = await new Response(result.stream).text();
    const parsed = JSON.parse(raw) as LeadsFile;
    return { counter: parsed.counter ?? 0, leads: parsed.leads ?? [] };
  } catch {
    return { counter: 0, leads: [] };
  }
}

async function writeLeadsFileAtomic(data: LeadsFile): Promise<void> {
  await put(BLOB_PATHNAME, JSON.stringify(data, null, 2), {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json",
  });
}

export const jsonLeadStore: LeadStore = {
  async create(input: LeadCreateInput): Promise<Lead> {
    const parsed = LeadCreateInputSchema.parse(input);

    return withLock(async () => {
      const file = await readLeadsFile();
      const counter = file.counter + 1;

      const lead = LeadSchema.parse({
        leadId: randomUUID(),
        leadNumber: formatLeadNumber(counter),
        createdAt: new Date().toISOString(),
        source: parsed.source,
        conversationId: parsed.conversationId ?? null,
        serviceCategory: parsed.serviceCategory ?? null,
        customerName: parsed.customerName,
        companyName: parsed.companyName ?? null,
        email: parsed.email ?? null,
        phone: parsed.phone ?? null,
        investmentLocation: parsed.investmentLocation,
        buildingType: parsed.buildingType ?? null,
        investmentType: parsed.investmentType ?? null,
        requestedScope: parsed.requestedScope ?? [],
        mainCurrent: parsed.mainCurrent ?? null,
        mainSwitchType: parsed.mainSwitchType ?? null,
        numberOfPwpButtons: parsed.numberOfPwpButtons ?? null,
        signallingRequirements: parsed.signallingRequirements ?? null,
        certificationRequirement: parsed.certificationRequirement ?? null,
        unitApprovalRequirement: parsed.unitApprovalRequirement ?? null,
        projectAvailable: parsed.projectAvailable ?? null,
        requestedDeadline: parsed.requestedDeadline ?? null,
        customerDescription: parsed.customerDescription ?? null,
        aiSummary: parsed.aiSummary ?? null,
        attachments: parsed.attachments ?? [],
        consentAccepted: true,
        leadStatus: "nowe",
      });

      file.counter = counter;
      file.leads.push(lead);
      await writeLeadsFileAtomic(file);
      return lead;
    });
  },

  async list(filter?: LeadListFilter): Promise<Lead[]> {
    const file = await readLeadsFile();
    let leads = file.leads;
    if (filter?.status) leads = leads.filter((l) => l.leadStatus === filter.status);
    if (filter?.source) leads = leads.filter((l) => l.source === filter.source);
    return [...leads].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async getById(leadId: string): Promise<Lead | null> {
    const file = await readLeadsFile();
    return file.leads.find((l) => l.leadId === leadId) ?? null;
  },

  async updateStatus(leadId: string, status: LeadStatus): Promise<Lead> {
    return withLock(async () => {
      const file = await readLeadsFile();
      const idx = file.leads.findIndex((l) => l.leadId === leadId);
      if (idx === -1) {
        throw new Error(`Lead ${leadId} not found`);
      }
      const updated: Lead = { ...file.leads[idx], leadStatus: status };
      file.leads[idx] = updated;
      await writeLeadsFileAtomic(file);
      return updated;
    });
  },
};
