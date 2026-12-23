import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/knowledge/breadcrumbs";
import { ArticleBlocks } from "@/components/knowledge/article-blocks";
import { ArticleCard } from "@/components/knowledge/article-card";
import { RichText } from "@/components/knowledge/rich-text";
import {
  KNOWLEDGE_BASE_PATH,
  articlePath,
  articles,
  getArticle,
  readingTimeMinutes,
} from "@/content/articles";
import { formatPolishDate } from "@/lib/format-date";
import { buildPageMetadata } from "@/lib/seo";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, serializeJsonLd } from "@/lib/structured-data";

// Tylko artykuły z rejestru; każdy inny adres to 404, nie pusta strona.
export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return buildPageMetadata({
    path: articlePath(article),
    title: article.title,
    description: article.description,
    article: { publishedTime: article.datePublished, modifiedTime: article.dateModified },
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const breadcrumbs = [
    { name: "Strona główna", path: "/" },
    { name: "Baza wiedzy", path: KNOWLEDGE_BASE_PATH },
    { name: article.title, path: articlePath(article) },
  ];
  const related = article.related.flatMap((relatedSlug) => {
    const found = getArticle(relatedSlug);
    return found ? [found] : [];
  });

  return (
    <div className="min-h-screen bg-ink pb-24 pt-28 text-paper">
      <Container className="max-w-3xl">
        <Breadcrumbs items={breadcrumbs} />

        <article className="mt-6">
          <header>
            <h1 className="font-display text-3xl font-bold uppercase leading-tight text-paper md:text-4xl">
              {article.title}
            </h1>
            <p className="mt-4 text-xs uppercase tracking-wide text-mist-dim">
              Redakcja FIRE CUT · Opublikowano{" "}
              <time dateTime={article.datePublished}>{formatPolishDate(article.datePublished)}</time> ·
              Stan prawny na{" "}
              <time dateTime={article.dateModified}>{formatPolishDate(article.dateModified)}</time> ·{" "}
              {readingTimeMinutes(article)} min czytania
            </p>
            <p className="mt-6 text-lg leading-relaxed text-mist">{article.excerpt}</p>
          </header>

          <nav aria-label="Spis treści" className="mt-8 rounded-md border border-steel bg-graphite p-5">
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-paper">
              W tym artykule
            </p>
            <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 text-sm text-mist marker:text-alarm">
              {article.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="transition-colors hover:text-paper">
                    {section.heading}
                  </a>
                </li>
              ))}
              {article.faq.length > 0 && (
                <li>
                  <a href="#faq" className="transition-colors hover:text-paper">
                    Najczęstsze pytania
                  </a>
                </li>
              )}
            </ol>
          </nav>

          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-12 scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold uppercase leading-snug text-paper">
                {section.heading}
              </h2>
              <ArticleBlocks blocks={section.blocks} />
            </section>
          ))}

          {article.faq.length > 0 && (
            <section id="faq" className="mt-12 scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold uppercase text-paper">
                Najczęstsze pytania
              </h2>
              <div className="mt-4 flex flex-col gap-6">
                {article.faq.map((entry) => (
                  <div key={entry.question}>
                    <h3 className="font-display text-base font-semibold text-paper">{entry.question}</h3>
                    <p className="mt-2 text-base leading-relaxed text-mist">
                      <RichText text={entry.answer} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section id="zrodla" className="mt-12 scroll-mt-28">
            <h2 className="font-display text-2xl font-semibold uppercase text-paper">Źródła</h2>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 text-sm leading-relaxed text-mist marker:text-alarm">
              {article.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    rel="noopener noreferrer"
                    className="text-alarm underline decoration-alarm/40 underline-offset-4 hover:text-alarm-bright"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-md border border-steel bg-graphite p-4 text-xs leading-relaxed text-mist-dim">
              Opracowanie ma charakter informacyjny i opisuje stan prawny na{" "}
              {formatPolishDate(article.dateModified)}. Nie zastępuje projektu ani uzgodnienia z
              rzeczoznawcą do spraw zabezpieczeń przeciwpożarowych — o rozwiązaniu dla konkretnego
              obiektu decyduje projekt.
            </p>
          </section>
        </article>

        {related.length > 0 && (
          <section className="mt-16" aria-labelledby="zobacz-takze">
            <h2 id="zobacz-takze" className="font-display text-xl font-semibold uppercase text-paper">
              Zobacz także
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-16 rounded-lg border border-steel bg-graphite p-8">
          <h2 className="font-display text-xl font-semibold uppercase text-paper">
            Potrzebujesz PWP dla swojego obiektu?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Zaprojektujemy, wykonamy i uruchomimy przeciwpożarowy wyłącznik prądu, a dokumentację
            przygotujemy pod uzgodnienie z rzeczoznawcą.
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
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd(article)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd(breadcrumbs)) }}
      />
      {article.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(article.faq)) }}
        />
      )}
    </div>
  );
}
