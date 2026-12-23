import { describe, it, expect } from "vitest";
import { siteConfig } from "./site-config";
import { absoluteUrl } from "./seo";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, knowledgeBaseJsonLd, serializeJsonLd } from "./structured-data";
import { KNOWLEDGE_BASE_DESCRIPTION, articlePath, articles } from "@/content/articles";

const base = siteConfig.url.replace(/\/+$/, "");

describe("articleJsonLd", () => {
  const article = articles[0];
  const schema = articleJsonLd(article);

  it("describes the article with its real dates and canonical URL", () => {
    expect(schema["@type"]).toBe("Article");
    expect(schema.headline).toBe(article.title);
    expect(schema.datePublished).toBe(article.datePublished);
    expect(schema.dateModified).toBe(article.dateModified);
    expect(schema.mainEntityOfPage["@id"]).toBe(absoluteUrl(articlePath(article)));
  });

  it("names the author and publisher inline, as Google requires", () => {
    expect(schema.author.name).toBe(siteConfig.name);
    expect(schema.publisher.name).toBe(siteConfig.name);
    expect(schema.author["@id"]).toBe(`${base}/#organization`);
  });

  it("cites the legal sources", () => {
    expect(schema.citation).toEqual(article.sources.map((s) => s.url));
  });
});

describe("breadcrumbJsonLd", () => {
  it("numbers items from 1 and uses absolute URLs", () => {
    const schema = breadcrumbJsonLd([
      { name: "Strona główna", path: "/" },
      { name: "Baza wiedzy", path: "/baza-wiedzy" },
    ]);
    expect(schema.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(schema.itemListElement[0].item).toBe(base);
    expect(schema.itemListElement[1].item).toBe(`${base}/baza-wiedzy`);
  });
});

describe("faqJsonLd", () => {
  it("strips link markup from answers", () => {
    const schema = faqJsonLd([{ question: "Co?", answer: "Zobacz [PWP](/baza-wiedzy/x)." }]);
    expect(schema.mainEntity[0].acceptedAnswer.text).toBe("Zobacz PWP.");
  });

  it("produces one Question per FAQ entry for every article", () => {
    for (const article of articles) {
      expect(faqJsonLd(article.faq).mainEntity).toHaveLength(article.faq.length);
    }
  });
});

describe("knowledgeBaseJsonLd", () => {
  it("lists every article in order", () => {
    const schema = knowledgeBaseJsonLd(articles, KNOWLEDGE_BASE_DESCRIPTION);
    expect(schema["@type"]).toBe("CollectionPage");
    expect(schema.mainEntity.itemListElement.map((i) => i.url)).toEqual(
      articles.map((a) => absoluteUrl(articlePath(a))),
    );
  });

  it("serializes safely for inline <script> embedding", () => {
    const json = serializeJsonLd(knowledgeBaseJsonLd(articles, KNOWLEDGE_BASE_DESCRIPTION));
    expect(json).not.toContain("</script");
  });
});
