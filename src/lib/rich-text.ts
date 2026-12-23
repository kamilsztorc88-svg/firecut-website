/**
 * Minimalny „markdown” dla treści artykułów: wyłącznie linki w postaci
 * [tekst](adres). Dzięki temu linkowanie wewnętrzne mieszka w samej treści,
 * a testy mogą sprawdzić, że żaden link nie prowadzi donikąd.
 */

export type RichTextSegment =
  | { type: "text"; value: string }
  | { type: "link"; label: string; href: string };

const LINK_PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function splitRichText(text: string): RichTextSegment[] {
  const segments: RichTextSegment[] = [];
  let cursor = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const start = match.index ?? 0;
    if (start > cursor) segments.push({ type: "text", value: text.slice(cursor, start) });
    segments.push({ type: "link", label: match[1], href: match[2] });
    cursor = start + match[0].length;
  }

  if (cursor < text.length) segments.push({ type: "text", value: text.slice(cursor) });
  return segments;
}

/** Tekst bez składni linków — do danych strukturalnych i liczenia słów. */
export function stripLinks(text: string): string {
  return text.replace(LINK_PATTERN, "$1");
}

export function extractLinks(text: string): string[] {
  return splitRichText(text).flatMap((segment) => (segment.type === "link" ? [segment.href] : []));
}
