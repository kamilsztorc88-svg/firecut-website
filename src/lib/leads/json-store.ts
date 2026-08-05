import { promises as fs } from "fs";
import path from "path";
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

// LEADS_DATA_DIR lets tests point the store at an isolated temp directory;
// production simply uses the repo-root /data folder.
const DATA_DIR = process.env.LEADS_DATA_DIR ?? path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

interface LeadsFile {
  counter: number;
  leads: Lead[];
}

// Serializes all read-modify-write cycles within this process so concurrent
// create/updateStatus calls never clobber each other. Not shared across
// processes/instances — documented single-instance limitation (see README).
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
    const raw = await fs.readFile(LEADS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as LeadsFile;
    return { counter: parsed.counter ?? 0, leads: parsed.leads ?? [] };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      return { counter: 0, leads: [] };
    }
    throw err;
  }
}

async function writeLeadsFileAtomic(data: LeadsFile): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${LEADS_FILE}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmpPath, LEADS_FILE);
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
