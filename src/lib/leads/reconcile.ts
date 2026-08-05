import type { ConfiguratorState } from "@/types/configurator";
import type { LeadCreateInput } from "@/types/lead";

const POWER_SYSTEM_LABELS: Record<string, string> = {
  przylacza: "Liczba przyłączy",
  transformatory: "Liczba transformatorów",
  agregaty: "Liczba agregatów",
  ups: "Liczba UPS-ów",
  fotowoltaika: "Instalacja fotowoltaiczna",
  magazynEnergii: "Magazyn energii",
  zasilaniePozarowe: "Zasilanie pożarowe",
  napiecie: "Napięcie znamionowe",
  liczbaRozdzielnic: "Liczba rozdzielnic objętych wyłączeniem",
};

function deriveInvestmentType(queryType: string): string | null {
  const lower = queryType.toLowerCase();
  if (lower.includes("nowy")) return "Nowy obiekt";
  if (lower.includes("modernizacj")) return "Modernizacja";
  return null;
}

function buildDescription(state: ConfiguratorState): string | null {
  const parts: string[] = [];

  const extraPowerSystem = Object.entries(state.powerSystem)
    .filter(([key]) => key !== "prad")
    .filter(([, value]) => value?.trim())
    .map(([key, value]) => `${POWER_SYSTEM_LABELS[key] ?? key}: ${value}`);
  if (extraPowerSystem.length) {
    parts.push(`Układ zasilania — ${extraPowerSystem.join(", ")}.`);
  }
  if (state.unknownParameters) {
    parts.push("Klient zaznaczył: nie zna parametrów układu zasilania.");
  }
  if (state.documentTypes.length) {
    parts.push(`Zadeklarowana dokumentacja: ${state.documentTypes.join(", ")}.`);
  }
  if (state.contact.nip?.trim()) {
    parts.push(`NIP: ${state.contact.nip.trim()}.`);
  }
  if (state.contact.notes?.trim()) {
    parts.push(`Dodatkowe informacje: ${state.contact.notes.trim()}`);
  }

  return parts.length ? parts.join(" ") : null;
}

/**
 * Maps the existing configurator form's field set onto the shared Lead
 * schema. Fields with a direct match map 1:1; fields the Lead schema has no
 * typed home for (most of `powerSystem`, document types, NIP, free notes)
 * are folded into `customerDescription` instead of being dropped, so no
 * information the customer typed is lost.
 */
export function mapConfiguratorStateToLeadCreateInput(
  state: ConfiguratorState,
): LeadCreateInput {
  return {
    source: "form",
    serviceCategory: state.queryType || null,
    buildingType: state.objectType || null,
    investmentType: deriveInvestmentType(state.queryType),
    investmentLocation: state.contact.location.trim(),
    requestedScope: state.scope,
    mainCurrent: state.powerSystem.prad?.trim() || null,
    mainSwitchType: null,
    numberOfPwpButtons: null,
    signallingRequirements: null,
    certificationRequirement: null,
    unitApprovalRequirement: null,
    projectAvailable: state.documentTypes.some((d) => d.includes("Projekt elektryczny"))
      ? "tak"
      : null,
    requestedDeadline: state.contact.plannedDate?.trim() || null,
    customerDescription: buildDescription(state),
    aiSummary: null,
    customerName: state.contact.fullName.trim(),
    companyName: state.contact.company?.trim() || null,
    email: state.contact.email?.trim() || null,
    phone: state.contact.phone?.trim() || null,
    attachments: state.fileNames.map((name) => ({ name })),
    consentAccepted: true,
  };
}
