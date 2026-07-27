import { describe, it, expect } from "vitest";
import {
  SearchKnowledgeBaseInputSchema,
  UpdateLeadDraftInputSchema,
  CreateLeadToolInputSchema,
  RequestHumanContactInputSchema,
  UploadLeadAttachmentInputSchema,
  ANTHROPIC_TOOL_DEFINITIONS,
  TOOL_NAMES,
} from "./tools";

describe("SearchKnowledgeBaseInputSchema", () => {
  it("accepts a valid query", () => {
    expect(SearchKnowledgeBaseInputSchema.safeParse({ query: "cena PWP" }).success).toBe(true);
  });

  it("rejects an empty query", () => {
    expect(SearchKnowledgeBaseInputSchema.safeParse({ query: "" }).success).toBe(false);
  });
});

describe("UpdateLeadDraftInputSchema", () => {
  it("accepts a partial patch with only some fields", () => {
    const result = UpdateLeadDraftInputSchema.safeParse({
      patch: { buildingType: "Hala produkcyjna" },
    });
    expect(result.success).toBe(true);
  });

  it("accepts the literal 'nieznane' value for technical fields", () => {
    const result = UpdateLeadDraftInputSchema.safeParse({
      patch: { mainCurrent: "nieznane" },
    });
    expect(result.success).toBe(true);
  });
});

describe("CreateLeadToolInputSchema", () => {
  it("rejects creation without the confirmed flag", () => {
    const result = CreateLeadToolInputSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("rejects creation when confirmed is present but false", () => {
    const result = CreateLeadToolInputSchema.safeParse({ confirmed: false });
    expect(result.success).toBe(false);
  });

  it("accepts creation with confirmed=true and nothing else", () => {
    // Lead fields themselves are validated by tool-handlers.ts against the
    // server-accumulated draft, not supplied here — see its own tests.
    const result = CreateLeadToolInputSchema.safeParse({ confirmed: true });
    expect(result.success).toBe(true);
  });
});

describe("RequestHumanContactInputSchema", () => {
  it("accepts an empty object (all fields optional)", () => {
    expect(RequestHumanContactInputSchema.safeParse({}).success).toBe(true);
  });

  it("rejects an invalid contactPreference value", () => {
    expect(
      RequestHumanContactInputSchema.safeParse({ contactPreference: "carrier-pigeon" }).success,
    ).toBe(false);
  });
});

describe("UploadLeadAttachmentInputSchema", () => {
  it("accepts a valid attachment reference", () => {
    expect(
      UploadLeadAttachmentInputSchema.safeParse({
        draftId: "draft-1",
        fileName: "schemat.pdf",
        size: 1024,
      }).success,
    ).toBe(true);
  });

  it("rejects a non-positive size", () => {
    expect(
      UploadLeadAttachmentInputSchema.safeParse({
        draftId: "draft-1",
        fileName: "schemat.pdf",
        size: 0,
      }).success,
    ).toBe(false);
  });
});

describe("ANTHROPIC_TOOL_DEFINITIONS", () => {
  it("defines exactly the six tools in TOOL_NAMES, in matching names", () => {
    const definedNames = ANTHROPIC_TOOL_DEFINITIONS.map((t) => t.name).sort();
    expect(definedNames).toEqual([...TOOL_NAMES].sort());
  });
});
