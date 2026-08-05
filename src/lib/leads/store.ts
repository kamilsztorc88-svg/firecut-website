import type { Lead, LeadCreateInput, LeadSource, LeadStatus } from "@/types/lead";

export interface LeadListFilter {
  status?: LeadStatus;
  source?: LeadSource;
}

/**
 * Storage contract for leads. The JSON-file implementation (json-store.ts) is
 * the only one wired up today. To move to a real database later, implement
 * this same interface against DATABASE_URL and swap the export in
 * `leadStore` below — no caller changes needed.
 */
export interface LeadStore {
  create(input: LeadCreateInput): Promise<Lead>;
  list(filter?: LeadListFilter): Promise<Lead[]>;
  getById(leadId: string): Promise<Lead | null>;
  updateStatus(leadId: string, status: LeadStatus): Promise<Lead>;
}

export { jsonLeadStore as leadStore } from "./json-store";
