import { describe, it, expect } from "vitest";
import { siteConfig } from "./site-config";
import { absoluteUrl, buildPageMetadata } from "./seo";
import { indexablePages, sitePages } from "./site-pages";
import { organizationJsonLd, serializeJsonLd, siteJsonLdGraph } from "./structured-data";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as getLlmsTxt } from "@/app/llms.txt/route";

const base = siteConfig.url.replace(/\/+$/, "");

describe("absoluteUrl", () => {
  it("returns the bare domain (no trailing slash) for the homepage", () => {
    expect(absoluteUrl("/")).toBe(base);
    expect(absoluteUrl("")).toBe(base);
  });

  it("joins sub-paths onto the canonical domain", () => {
    expect(absoluteUrl("/baza-wiedzy/pwp")).toBe(`${base}/baza-wiedzy/pwp`);
    expect(absoluteUrl("baza-wiedzy")).toBe(`${base}/baza-wiedzy`);
  });
});

describe("buildPageMetadata", () => {
  it("gives every page its OWN canonical and og:url (regression: layout canonical used to point every subpage at the homepage)", () => {
    const meta = buildPageMetadata({ path: "/baza-wiedzy/pwp", title: "PWP" });
    expect(meta.alternates?.canonical).toBe(`${base}/baza-wiedzy/pwp`);
    expect(meta.openGraph?.url).toBe(`${base}/baza-wiedzy/pwp`);
  });

  it("omits title/description when not given so the site defaults apply", () => {
    const meta = buildPageMetadata({ path: "/" });
    expect(meta.title).toBeUndefined();
    expect(meta.description).toBeUndefined();
    expect(meta.openGraph?.title).toBe(siteConfig.tagline);
  });

  it("only sets robots when noindex is requested", () => {
    expect(buildPageMetadata({ path: "/x" }).robots).toBeUndefined();
    expect(buildPageMetadata({ path: "/x", noindex: true }).robots).toEqual({
      index: false,
      follow: true,
    });
  });
});

describe("site page registry", () => {
  it("has unique, absolute-path entries", () => {
    const paths = sitePages.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) expect(path.startsWith("/")).toBe(true);
  });

  it("uses real, non-future YYYY-MM-DD dates for lastModified", () => {
    for (const page of sitePages) {
      expect(page.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(page.lastModified).getTime()).toBeLessThanOrEqual(Date.now());
    }
  });
});

describe("sitemap.xml", () => {
  const entries = sitemap();

  it("lists exactly the indexable pages and never a noindex page", () => {
    const urls = entries.map((e) => e.url);
    expect(urls).toEqual(indexablePages.map((p) => absoluteUrl(p.path)));
    for (const page of sitePages.filter((p) => !p.indexable)) {
      expect(urls).not.toContain(absoluteUrl(page.path));
    }
  });

  it("does not fake freshness with the build time", () => {
    for (const entry of entries) {
      expect(typeof entry.lastModified).toBe("string");
    }
  });
});

describe("robots.txt", () => {
  it("allows crawling, blocks only /api/, and points to the canonical sitemap", () => {
    const result = robots();
    expect(result.rules).toEqual({ userAgent: "*", allow: "/", disallow: ["/api/"] });
    expect(result.sitemap).toBe(`${base}/sitemap.xml`);
  });
});

describe("structured data", () => {
  it("describes the organization with verified company data only", () => {
    expect(organizationJsonLd.legalName).toBe(siteConfig.company.legalName);
    expect(organizationJsonLd.taxID).toMatch(/^\d{10}$/);
    expect(organizationJsonLd.telephone).toMatch(/^\+\d{11}$/);
    expect(organizationJsonLd.address.addressCountry).toBe("PL");
    expect(organizationJsonLd.logo.url.startsWith(`${base}/`)).toBe(true);
  });

  it("never leaks '[... — uzupełnij]' placeholders into the schema", () => {
    expect(serializeJsonLd(siteJsonLdGraph)).not.toMatch(/uzupełnij/i);
    if ("sameAs" in organizationJsonLd) {
      for (const url of organizationJsonLd.sameAs as string[]) expect(url).toMatch(/^https?:\/\//);
    }
  });

  it("escapes '<' so the JSON can never close its <script> tag", () => {
    expect(serializeJsonLd({ x: "</script><b>" })).not.toContain("<");
  });
});

describe("llms.txt", () => {
  it("lists every indexable page, the services and the contact data", async () => {
    const response = getLlmsTxt();
    expect(response.headers.get("Content-Type")).toContain("text/plain");
    const body = await response.text();

    expect(body.startsWith(`# ${siteConfig.name}`)).toBe(true);
    for (const page of indexablePages) expect(body).toContain(absoluteUrl(page.path));
    expect(body).toContain(siteConfig.contact.email);
    expect(body).toContain(siteConfig.company.nip);
    expect(body).not.toMatch(/uzupełnij/i);
  });

  it("does not advertise noindex pages", async () => {
    const body = await getLlmsTxt().text();
    for (const page of sitePages.filter((p) => !p.indexable)) {
      expect(body).not.toContain(absoluteUrl(page.path));
    }
  });
});
