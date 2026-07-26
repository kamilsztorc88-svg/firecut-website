import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icons";
import { comparisonPaths } from "@/data/comparison";

export function ComparisonSection() {
  return (
    <section id="dobor-pwp" className="border-y border-steel bg-graphite py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Dwie ścieżki realizacji"
            title="Dobierz rozwiązanie do wymagań obiektu"
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {comparisonPaths.map((path, i) => (
            <Reveal
              key={path.title}
              delay={i * 0.1}
              className="h-full"
            >
              <div
                id={i === 1 ? "dopuszczenie-jednostkowe" : undefined}
                className="flex h-full scroll-mt-24 flex-col rounded-lg border border-steel bg-anthracite p-8"
              >
                <h3 className="font-display text-xl font-semibold uppercase text-paper">
                  {path.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{path.audience}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {path.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-paper">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-alarm" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10">
          <p className="mx-auto max-w-2xl text-balance text-center text-sm text-mist-dim">
            Ostateczny sposób realizacji zależy od projektu, warunków technicznych, dokumentacji
            obiektu oraz uzgodnień z rzeczoznawcą.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
