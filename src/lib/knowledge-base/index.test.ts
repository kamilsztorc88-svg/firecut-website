import { describe, it, expect } from "vitest";
import { searchKnowledgeBase } from "./index";

describe("searchKnowledgeBase", () => {
  it("finds a relevant sample document for a known-scope query", () => {
    const results = searchKnowledgeBase("dopuszczenie jednostkowe certyfikacja CNBOP");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].doc.id).toBe("certification-and-approval");
  });

  it("matches regardless of Polish diacritics in the query", () => {
    const withDiacritics = searchKnowledgeBase("obszar dzialania caly kraj");
    expect(withDiacritics.length).toBeGreaterThan(0);
  });

  it("injects live contact details into the contact-method document", () => {
    const results = searchKnowledgeBase("kontakt telefon e-mail");
    const contactDoc = results.find((r) => r.doc.id === "contact-method");
    expect(contactDoc).toBeDefined();
    expect(contactDoc?.doc.content).toMatch(/Telefon:/);
    expect(contactDoc?.doc.content).toMatch(/E-mail:/);
  });

  it("returns an empty array for a query with no meaningful tokens", () => {
    expect(searchKnowledgeBase("???")).toEqual([]);
  });

  it("also searches the existing published FAQ content", () => {
    const results = searchKnowledgeBase("czy PWP wyłącza wszystkie obwody w budynku");
    expect(results.some((r) => r.doc.id.startsWith("faq-"))).toBe(true);
  });
});
