import { describe, it, expect } from "vitest";
import { runMockScript, findCurrentStep } from "./script";
import type { LeadDraft } from "@/types/lead";

function runSequence(answers: string[]) {
  let draft: LeadDraft = {};
  let lastResult = runMockScript({ draft, userMessage: "", isFirstTurn: true });
  draft = lastResult.draft;

  for (const answer of answers) {
    lastResult = runMockScript({ draft, userMessage: answer, isFirstTurn: false });
    draft = lastResult.draft;
  }
  return lastResult;
}

describe("runMockScript", () => {
  it("opens with the exact required first message and quick replies", () => {
    const result = runMockScript({ draft: {}, userMessage: "", isFirstTurn: true });
    expect(result.message).toBe(
      "Dzień dobry. Pomogę ustalić, jakiego rozwiązania PWP potrzebujesz. Możesz odpowiedzieć na kilka pytań albo od razu przejść do formularza.",
    );
    expect(result.quickReplies).toHaveLength(8);
    expect(result.stage).toBe("intro");
  });

  it("is deterministic — the same input sequence always produces the same output sequence", () => {
    const answers = [
      "Potrzebuję kompletnego zestawu PWP",
      "Hala produkcyjna",
      "Katowice",
      "Nie wiem",
    ];
    const run1 = runSequence(answers);
    const run2 = runSequence(answers);
    expect(run1).toEqual(run2);
  });

  it("accepts 'Nie wiem' at every qualifying question without blocking progress", () => {
    const answers = [
      "Potrzebuję projektu",
      "Magazyn",
      "Wrocław",
      "Nie wiem", // projectAvailable
      "Nie wiem", // mainCurrent
      "Nie wiem", // mainSwitchType
      "Nie wiem", // numberOfPwpButtons
      "Nie wiem", // signallingRequirements
      "Nie wiem", // certificationRequirement
      "Nie wiem", // unitApprovalRequirement
      "Projekt", // requestedScope
      "Jak najszybciej", // requestedDeadline
      "Jan Testowy", // customerName
      "jan@example.com", // contact
    ];
    const result = runSequence(answers);
    expect(result.stage).toBe("summary");
    expect(result.message).toContain("Podsumowanie zgłoszenia");
  });

  it("never creates a lead without an explicit confirmed flag, even after 'Wyślij zgłoszenie'", () => {
    const answers = [
      "Potrzebuję projektu",
      "Magazyn",
      "Wrocław",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Projekt",
      "Jak najszybciej",
      "Jan Testowy",
      "jan@example.com",
      "Wyślij zgłoszenie",
    ];
    const result = runSequence(answers);
    expect(result.stage).toBe("summary");
    expect((result as { requestLeadCreation?: boolean }).requestLeadCreation).toBeFalsy();
  });

  it("flags lead creation only once confirmed=true accompanies 'Wyślij zgłoszenie'", () => {
    let draft: LeadDraft = {};
    let result = runMockScript({ draft, userMessage: "", isFirstTurn: true });
    draft = result.draft;

    const answers = [
      "Potrzebuję projektu",
      "Magazyn",
      "Wrocław",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Nie wiem",
      "Projekt",
      "Jak najszybciej",
      "Jan Testowy",
      "jan@example.com",
    ];
    for (const answer of answers) {
      result = runMockScript({ draft, userMessage: answer, isFirstTurn: false });
      draft = result.draft;
    }

    const confirmed = runMockScript({ draft, userMessage: "Wyślij zgłoszenie", isFirstTurn: false, confirmed: true });
    expect(confirmed.requestLeadCreation).toBe(true);
    expect(confirmed.stage).toBe("created");
  });

  it("routes technical questions through the knowledge base before qualifying", () => {
    let draft: LeadDraft = {};
    let result = runMockScript({ draft, userMessage: "", isFirstTurn: true });
    draft = result.draft;

    result = runMockScript({ draft, userMessage: "Mam pytanie techniczne", isFirstTurn: false });
    draft = result.draft;
    expect(draft.serviceCategory).toBe("Pytanie techniczne");

    result = runMockScript({
      draft,
      userMessage: "Czy każdy PWP musi posiadać certyfikat CNBOP?",
      isFirstTurn: false,
    });
    expect(result.message.length).toBeGreaterThan(0);
    expect(result.draft.customerDescription).toContain("Czy każdy PWP");
  });

  it("routes 'Chcę porozmawiać z człowiekiem' to the human_requested stage immediately", () => {
    const result = runSequence(["Chcę porozmawiać z człowiekiem"]);
    expect(result.stage).toBe("human_requested");
  });

  it("findCurrentStep returns null once every qualifying field and contact are filled", () => {
    const fullDraft: LeadDraft = {
      buildingType: "Magazyn",
      investmentLocation: "Wrocław",
      projectAvailable: "nieznane",
      mainCurrent: "nieznane",
      mainSwitchType: "nieznane",
      numberOfPwpButtons: "nieznane",
      signallingRequirements: "nieznane",
      certificationRequirement: "nieznane",
      unitApprovalRequirement: "nieznane",
      requestedScope: ["Projekt"],
      requestedDeadline: "Jak najszybciej",
      customerName: "Jan Testowy",
      email: "jan@example.com",
    };
    expect(findCurrentStep(fullDraft)).toBeNull();
  });
});
