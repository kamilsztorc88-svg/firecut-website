import type { ArticleBlock } from "@/content/articles/types";
import { RichText } from "./rich-text";

export function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className="mt-4 text-base leading-relaxed text-mist">
                <RichText text={block.text} />
              </p>
            );
          case "ul":
            return (
              <ul
                key={index}
                className="mt-4 flex list-disc flex-col gap-2 pl-6 text-base leading-relaxed text-mist marker:text-alarm"
              >
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol
                key={index}
                className="mt-4 flex list-decimal flex-col gap-2 pl-6 text-base leading-relaxed text-mist marker:font-semibold marker:text-alarm"
              >
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <aside key={index} className="mt-6 rounded-md border border-alarm/40 bg-alarm/10 p-5">
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-paper">
                  {block.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  <RichText text={block.text} />
                </p>
              </aside>
            );
        }
      })}
    </>
  );
}
