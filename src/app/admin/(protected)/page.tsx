import type { Metadata } from "next";
import { leadStore } from "@/lib/leads/store";
import { LeadStatusSelect } from "@/components/admin/lead-status-select";
import { LogoutButton } from "@/components/admin/logout-button";

export const metadata: Metadata = {
  title: "Zgłoszenia — panel FIRE CUT",
  robots: { index: false, follow: false },
};

// Always reads the current store contents — never cached across requests.
export const dynamic = "force-dynamic";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function AdminLeadsPage() {
  const leads = await leadStore.list();

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase text-paper">Zgłoszenia</h1>
          <p className="mt-1 text-sm text-mist">{leads.length} zgłoszeń łącznie.</p>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-8 overflow-x-auto rounded-lg border border-steel">
        <table className="w-full min-w-[1000px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-steel bg-graphite text-xs uppercase tracking-wide text-mist-dim">
              <th className="px-4 py-3">Numer</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3">Klient</th>
              <th className="px-4 py-3">Kontakt</th>
              <th className="px-4 py-3">Usługa</th>
              <th className="px-4 py-3">Lokalizacja</th>
              <th className="px-4 py-3">Podsumowanie</th>
              <th className="px-4 py-3">Załączniki</th>
              <th className="px-4 py-3">Źródło</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.length === 0 && (
              <tr>
                <td colSpan={10} className="px-4 py-8 text-center text-mist">
                  Brak zgłoszeń. Pojawią się tu zgłoszenia z formularza i agenta AI.
                </td>
              </tr>
            )}
            {leads.map((lead) => (
              <tr key={lead.leadId} className="border-b border-steel bg-anthracite align-top">
                <td className="whitespace-nowrap px-4 py-3 font-medium text-paper">
                  {lead.leadNumber}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-mist">{formatDate(lead.createdAt)}</td>
                <td className="px-4 py-3 text-paper">
                  {lead.customerName}
                  {lead.companyName && <div className="text-xs text-mist">{lead.companyName}</div>}
                </td>
                <td className="px-4 py-3 text-mist">
                  {lead.phone && <div>{lead.phone}</div>}
                  {lead.email && <div>{lead.email}</div>}
                </td>
                <td className="px-4 py-3 text-mist">{lead.serviceCategory ?? "—"}</td>
                <td className="px-4 py-3 text-mist">{lead.investmentLocation}</td>
                <td className="max-w-xs px-4 py-3 text-xs text-mist-dim">
                  {lead.aiSummary || lead.customerDescription || "—"}
                </td>
                <td className="px-4 py-3 text-mist">
                  {lead.attachments.length > 0 ? lead.attachments.map((a) => a.name).join(", ") : "—"}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full border border-steel-light px-2 py-0.5 text-[11px] uppercase text-mist">
                    {lead.source === "agent" ? "Agent AI" : "Formularz"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <LeadStatusSelect leadId={lead.leadId} status={lead.leadStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
