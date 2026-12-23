import { Fragment } from "react";
import Link from "next/link";
import { splitRichText } from "@/lib/rich-text";

const linkClass =
  "text-alarm underline decoration-alarm/40 underline-offset-4 transition-colors hover:text-alarm-bright hover:decoration-alarm-bright";

/** Renderuje tekst artykułu z linkami [tekst](adres); linki wewnętrzne idą przez next/link. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {splitRichText(text).map((segment, index) => {
        if (segment.type === "text") return <Fragment key={index}>{segment.value}</Fragment>;
        if (/^https?:\/\//.test(segment.href)) {
          return (
            <a key={index} href={segment.href} rel="noopener noreferrer" className={linkClass}>
              {segment.label}
            </a>
          );
        }
        return (
          <Link key={index} href={segment.href} className={linkClass}>
            {segment.label}
          </Link>
        );
      })}
    </>
  );
}
