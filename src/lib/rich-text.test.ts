import { describe, it, expect } from "vitest";
import { extractLinks, splitRichText, stripLinks } from "./rich-text";

describe("splitRichText", () => {
  it("returns a single text segment when there are no links", () => {
    expect(splitRichText("zwykły tekst")).toEqual([{ type: "text", value: "zwykły tekst" }]);
  });

  it("splits text around links and preserves order", () => {
    expect(splitRichText("Zobacz [artykuł](/baza-wiedzy/x) oraz [PN](https://example.com/a?b=1).")).toEqual([
      { type: "text", value: "Zobacz " },
      { type: "link", label: "artykuł", href: "/baza-wiedzy/x" },
      { type: "text", value: " oraz " },
      { type: "link", label: "PN", href: "https://example.com/a?b=1" },
      { type: "text", value: "." },
    ]);
  });

  it("handles a link at the very start or end of the text", () => {
    expect(splitRichText("[a](/x)")).toEqual([{ type: "link", label: "a", href: "/x" }]);
  });

  it("can be called repeatedly (no leaked regex state)", () => {
    const first = splitRichText("[a](/x) i [b](/y)");
    const second = splitRichText("[a](/x) i [b](/y)");
    expect(second).toEqual(first);
  });
});

describe("stripLinks / extractLinks", () => {
  it("keeps the label and drops the address", () => {
    expect(stripLinks("Zobacz [PWP](/baza-wiedzy/x) teraz")).toBe("Zobacz PWP teraz");
  });

  it("lists every link target", () => {
    expect(extractLinks("[a](/x) [b](/y#z)")).toEqual(["/x", "/y#z"]);
    expect(extractLinks("brak linków")).toEqual([]);
  });
});
