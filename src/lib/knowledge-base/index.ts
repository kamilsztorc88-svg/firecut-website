import { readFileSync } from "fs";
import path from "path";
import { faqItems } from "@/data/faq";
import { siteConfig } from "@/lib/site-config";

export interface KnowledgeBaseDoc {
  id: string;
  title: string;
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), "src", "lib", "knowledge-base", "content");

const CONTENT_FILES = [
  "company.md",
  "scope-of-services.md",
  "process.md",
  "quote-requirements.md",
  "design-production-startup.md",
  "certification-and-approval.md",
  "pricing-policy.md",
  "service-area.md",
  "contact-method.md",
];

function stripSampleContentComment(text: string): string {
  return text.replace(/<!--\s*SAMPLE CONTENT[\s\S]*?-->/gi, "").trim();
}

function loadMarkdownDocs(): KnowledgeBaseDoc[] {
  return CONTENT_FILES.map((file) => {
    const raw = readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const withoutAdminNotes = raw.replace(/<!--\s*ADMIN:[\s\S]*?-->/gi, "");
    const content = stripSampleContentComment(withoutAdminNotes);
    const titleMatch = content.match(/^#\s+(.+)$/m);
    return {
      id: file.replace(/\.md$/, ""),
      title: titleMatch?.[1] ?? file,
      content,
    };
  });
}

function loadFaqDocs(): KnowledgeBaseDoc[] {
  // Reuses the site's existing, already-published FAQ content instead of
  // maintaining a second copy — keeps the agent's answers consistent with
  // what visitors can already read on the page.
  return faqItems.map((item, i) => ({
    id: `faq-${i}`,
    title: item.question,
    content: `${item.question}\n${item.answer}`,
  }));
}

let cachedDocs: KnowledgeBaseDoc[] | null = null;

function getAllDocs(): KnowledgeBaseDoc[] {
  if (!cachedDocs) {
    cachedDocs = [...loadMarkdownDocs(), ...loadFaqDocs()];
  }
  return cachedDocs;
}

const COMBINING_DIACRITICS = new RegExp("[̀-ͯ]", "g");

function tokenize(text: string): string[] {
  return (
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(COMBINING_DIACRITICS, "") // strip diacritics for more forgiving matching
      .match(/[a-z0-9]+/g) ?? []
  );
}

export interface KnowledgeBaseSearchResult {
  doc: KnowledgeBaseDoc;
  score: number;
}

/** Simple keyword-overlap search — no embeddings/vector store needed for this content size. */
export function searchKnowledgeBase(query: string, limit = 3): KnowledgeBaseSearchResult[] {
  const queryTokens = new Set(tokenize(query));
  if (queryTokens.size === 0) return [];

  const results = getAllDocs()
    .map((doc) => {
      const docTokens = tokenize(`${doc.title} ${doc.content}`);
      let score = 0;
      for (const token of docTokens) {
        if (queryTokens.has(token)) score += 1;
      }
      return { doc, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return results.map((r) => {
    if (r.doc.id === "contact-method") {
      return {
        ...r,
        doc: {
          ...r.doc,
          content: `${r.doc.content}\n\nTelefon: ${siteConfig.contact.phone}\nE-mail: ${siteConfig.contact.email}\nAdres: ${siteConfig.contact.address}`,
        },
      };
    }
    return r;
  });
}
