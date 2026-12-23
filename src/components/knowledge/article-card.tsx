import Link from "next/link";
import { articlePath, readingTimeMinutes, type Article } from "@/content/articles";

/** `as` pozwala zachować poprawną hierarchię nagłówków na stronie, która osadza kartę. */
export function ArticleCard({ article, as: Heading = "h3" }: { article: Article; as?: "h2" | "h3" }) {
  return (
    <Link
      href={articlePath(article)}
      className="group flex h-full flex-col rounded-lg border border-steel bg-anthracite p-6 transition-colors hover:border-alarm"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-alarm">
        {readingTimeMinutes(article)} min czytania
      </p>
      <Heading className="mt-3 font-display text-lg font-semibold uppercase leading-snug text-paper">
        {article.title}
      </Heading>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{article.excerpt}</p>
      <span className="mt-5 text-xs font-semibold uppercase tracking-wide text-alarm transition-colors group-hover:text-alarm-bright">
        Czytaj dalej →
      </span>
    </Link>
  );
}
