import { describe, it, expect } from "vitest";
import { articles, articlePath, getArticle, readingTimeMinutes } from "./index";
import type { Article, ArticleBlock } from "./types";
import { extractLinks, stripLinks } from "@/lib/rich-text";
import { sitePages } from "@/lib/site-pages";
import sitemap from "@/app/sitemap";
import { absoluteUrl } from "@/lib/seo";

const blockTexts = (block: ArticleBlock): string[] => {
  if (block.type === "p") return [block.text];
  if (block.type === "callout") return [block.title, block.text];
  return block.items;
};

/** Cały tekst artykułu — treść, FAQ i źródła — do wspólnych kontroli. */
const allTexts = (article: Article): string[] => [
  article.title,
  article.description,
  article.excerpt,
  ...article.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap(blockTexts)]),
  ...article.faq.flatMap((f) => [f.question, f.answer]),
  ...article.sources.map((s) => s.label),
];

const knownPaths = new Set(sitePages.map((page) => page.path));

describe("knowledge base articles", () => {
  it("has at least the three launch articles", () => {
    expect(articles.length).toBeGreaterThanOrEqual(3);
  });

  it("uses unique, URL-safe slugs", () => {
    const slugs = articles.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("looks up articles by slug", () => {
    for (const article of articles) expect(getArticle(article.slug)).toBe(article);
    expect(getArticle("nie-ma-takiego")).toBeUndefined();
  });

  describe.each(articles.map((a) => [a.slug, a] as const))("%s", (_slug, article) => {
    it("has a title and meta description of search-friendly length", () => {
      expect(article.title.length).toBeGreaterThan(20);
      expect(article.title.length).toBeLessThanOrEqual(65);
      expect(article.description.length).toBeGreaterThanOrEqual(100);
      expect(article.description.length).toBeLessThanOrEqual(160);
      expect(article.excerpt.length).toBeGreaterThan(60);
    });

    it("has real, ordered, non-future dates", () => {
      expect(article.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.dateModified >= article.datePublished).toBe(true);
      // Data bez godziny to północ UTC; w Polsce „dziś” bywa już o dobę przed UTC.
      const oneDay = 24 * 60 * 60 * 1000;
      expect(new Date(article.dateModified).getTime()).toBeLessThanOrEqual(Date.now() + oneDay);
    });

    it("has unique section ids and no empty sections", () => {
      const ids = article.sections.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const section of article.sections) {
        expect(section.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(section.blocks.length).toBeGreaterThan(0);
      }
    });

    it("cites at least one https source and a legal act", () => {
      expect(article.sources.length).toBeGreaterThan(0);
      for (const source of article.sources) expect(source.url).toMatch(/^https:\/\//);
      expect(allTexts(article).join(" ")).toMatch(/Dz\.U\./);
    });

    it("has an FAQ with substantive answers", () => {
      expect(article.faq.length).toBeGreaterThanOrEqual(3);
      for (const entry of article.faq) {
        expect(entry.question.endsWith("?")).toBe(true);
        expect(stripLinks(entry.answer).length).toBeGreaterThan(40);
      }
    });

    it("contains no placeholder or draft wording", () => {
      expect(allTexts(article).join("\n")).not.toMatch(/uzupełnij|TODO|lorem|do weryfikacji|\[\.\.\.\]/i);
    });

    it("never links to a page that does not exist", () => {
      const links = allTexts(article).flatMap(extractLinks);
      expect(links.length).toBeGreaterThan(0);
      for (const href of links) {
        if (/^https?:\/\//.test(href)) continue;
        expect(href.startsWith("/")).toBe(true);
        const path = href.split("#")[0] || "/";
        expect(knownPaths.has(path)).toBe(true);
      }
    });

    it("lists only existing, different articles as related", () => {
      expect(article.related.length).toBeGreaterThan(0);
      for (const slug of article.related) {
        expect(slug).not.toBe(article.slug);
        expect(getArticle(slug)).toBeDefined();
      }
    });

    it("has a positive reading time", () => {
      expect(readingTimeMinutes(article)).toBeGreaterThanOrEqual(1);
    });
  });

  it("links every article from at least one other article (no orphan pages)", () => {
    for (const article of articles) {
      const inbound = articles.some(
        (other) =>
          other.slug !== article.slug &&
          (other.related.includes(article.slug) ||
            allTexts(other).flatMap(extractLinks).includes(articlePath(article))),
      );
      expect(inbound).toBe(true);
    }
  });

  it("registers every article in the page registry and the sitemap with its real date", () => {
    const sitemapEntries = sitemap();
    for (const article of articles) {
      const page = sitePages.find((p) => p.path === articlePath(article));
      expect(page?.indexable).toBe(true);
      expect(page?.lastModified).toBe(article.dateModified);
      const entry = sitemapEntries.find((e) => e.url === absoluteUrl(articlePath(article)));
      expect(entry?.lastModified).toBe(article.dateModified);
    }
  });
});
