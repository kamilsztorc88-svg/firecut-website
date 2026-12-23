import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/knowledge/breadcrumbs";
import { ArticleCard } from "@/components/knowledge/article-card";
import {
  KNOWLEDGE_BASE_DESCRIPTION,
  KNOWLEDGE_BASE_PATH,
  KNOWLEDGE_BASE_TITLE,
  articles,
} from "@/content/articles";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, knowledgeBaseJsonLd, serializeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  path: KNOWLEDGE_BASE_PATH,
  title: KNOWLEDGE_BASE_TITLE,
  description: KNOWLEDGE_BASE_DESCRIPTION,
});

const breadcrumbs = [
  { name: "Strona główna", path: "/" },
  { name: "Baza wiedzy", path: KNOWLEDGE_BASE_PATH },
];

export default function KnowledgeBasePage() {
  return (
    <div className="min-h-screen bg-ink pb-24 pt-28 text-paper">
      <Container>
        <Breadcrumbs items={breadcrumbs} />

        <header className="mt-6 max-w-3xl">
          <h1 className="font-display text-3xl font-bold uppercase leading-tight text-paper md:text-4xl">
            {KNOWLEDGE_BASE_TITLE}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-mist">
            Praktyczne opracowania dla inwestorów, projektantów, wykonawców instalacji elektrycznych
            i rzeczoznawców do spraw zabezpieczeń przeciwpożarowych. Każdy artykuł wskazuje podstawę
            prawną (z numerem paragrafu), datę, na którą opisujemy stan prawny, oraz źródła.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} as="h2" />
          ))}
        </div>

        <section className="mt-16 rounded-lg border border-steel bg-graphite p-8">
          <h2 className="font-display text-xl font-semibold uppercase text-paper">
            Masz konkretny obiekt do zabezpieczenia?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
            Ogólne zasady to dopiero początek — o rozwiązaniu decyduje układ zasilania i projekt
            obiektu. Prześlij podstawowe dane, a przygotujemy wstępny zakres i wycenę.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="/#konfigurator" variant="primary">
              Wyceń swój PWP
            </Button>
            <Button href="/#kontakt" variant="outline">
              Porozmawiaj z inżynierem
            </Button>
          </div>
        </section>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(knowledgeBaseJsonLd(articles, KNOWLEDGE_BASE_DESCRIPTION)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd(breadcrumbs)) }}
      />
    </div>
  );
}
