import { describe, it, expect } from "vitest";
import { mapConfiguratorStateToLeadCreateInput } from "./reconcile";
import { initialConfiguratorState } from "@/types/configurator";
import type { ConfiguratorState } from "@/types/configurator";

function buildState(overrides: Partial<ConfiguratorState> = {}): ConfiguratorState {
  return {
    ...initialConfiguratorState,
    ...overrides,
    contact: { ...initialConfiguratorState.contact, ...(overrides.contact ?? {}) },
  };
}

describe("mapConfiguratorStateToLeadCreateInput", () => {
  it("maps directly-corresponding fields", () => {
    const state = buildState({
      queryType: "Nowy układ PWP",
      objectType: "Hala produkcyjna",
      scope: ["Projekt", "Montaż"],
      powerSystem: { prad: "250A" },
      contact: {
        fullName: "Jan Kowalski",
        company: "ACME",
        nip: "1234567890",
        phone: "500600700",
        email: "jan@acme.pl",
        location: "Poznań",
        plannedDate: "1–3 miesiące",
        notes: "",
      },
    });

    const result = mapConfiguratorStateToLeadCreateInput(state);

    expect(result.source).toBe("form");
    expect(result.serviceCategory).toBe("Nowy układ PWP");
    expect(result.buildingType).toBe("Hala produkcyjna");
    expect(result.investmentType).toBe("Nowy obiekt");
    expect(result.investmentLocation).toBe("Poznań");
    expect(result.requestedScope).toEqual(["Projekt", "Montaż"]);
    expect(result.mainCurrent).toBe("250A");
    expect(result.customerName).toBe("Jan Kowalski");
    expect(result.companyName).toBe("ACME");
    expect(result.email).toBe("jan@acme.pl");
    expect(result.phone).toBe("500600700");
    expect(result.requestedDeadline).toBe("1–3 miesiące");
  });

  it("folds unmapped powerSystem fields and notes into customerDescription instead of dropping them", () => {
    const state = buildState({
      powerSystem: { transformatory: "2", agregaty: "1", prad: "400A" },
      unknownParameters: true,
      documentTypes: ["Projekt elektryczny", "Schemat rozdzielnicy"],
      contact: {
        ...initialConfiguratorState.contact,
        fullName: "Anna Nowak",
        location: "Wrocław",
        email: "anna@example.com",
        nip: "9876543210",
        notes: "Budowa zacznie się w przyszłym miesiącu.",
      },
    });

    const result = mapConfiguratorStateToLeadCreateInput(state);

    expect(result.customerDescription).toContain("transformatorów");
    expect(result.customerDescription).toContain("agregatów");
    expect(result.customerDescription).toContain("nie zna parametrów");
    expect(result.customerDescription).toContain("Projekt elektryczny");
    expect(result.customerDescription).toContain("9876543210");
    expect(result.customerDescription).toContain("Budowa zacznie się");
    expect(result.projectAvailable).toBe("tak");
    // mainCurrent still maps directly even though other powerSystem fields are folded
    expect(result.mainCurrent).toBe("400A");
  });

  it("maps modernization query type to the correct investment type", () => {
    const state = buildState({ queryType: "Modernizacja istniejącego PWP" });
    const result = mapConfiguratorStateToLeadCreateInput(state);
    expect(result.investmentType).toBe("Modernizacja");
  });

  it("captures uploaded file names as attachment references", () => {
    const state = buildState({ fileNames: ["schemat.pdf", "zdjecie.jpg"] });
    const result = mapConfiguratorStateToLeadCreateInput(state);
    expect(result.attachments).toEqual([{ name: "schemat.pdf" }, { name: "zdjecie.jpg" }]);
  });
});
