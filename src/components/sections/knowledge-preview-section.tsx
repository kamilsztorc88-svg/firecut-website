import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ArticleCard } from "@/components/knowledge/article-card";
import { KNOWLEDGE_BASE_PATH, articles } from "@/content/articles";

/**
 * Linki ze strony głównej (najmocniejszej w serwisie) do artykułów bazy
 * wiedzy — to główny kanał przekazywania autorytetu do nowych podstron.
 */
export function KnowledgePreviewSection() {
  return (
    <section id="baza-wiedzy" className="border-y border-steel bg-graphite py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Baza wiedzy"
            title="Przepisy i praktyka PWP"
            lead="Rzetelne opracowania oparte na przepisach: kiedy wymagany jest przeciwpożarowy wyłącznik prądu, jak go uzgodnić z rzeczoznawcą i jak powiązać z fotowoltaiką oraz magazynem energii."
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.08} className="h-full">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center">
          <Link
            href={KNOWLEDGE_BASE_PATH}
            className="text-sm font-semibold uppercase tracking-wide text-alarm transition-colors hover:text-alarm-bright"
          >
            Wszystkie artykuły →
          </Link>
        </p>
      </Container>
    </section>
  );
}
