import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { segments } from "@/data/segments";

export function SegmentsSection() {
  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <SectionHeading label="Klienci" title="Dla kogo pracujemy" align="center" />
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {segments.map((segment, i) => (
            <Reveal key={segment.title} delay={Math.min(i * 0.04, 0.3)}>
              <div className="h-full rounded-lg border border-steel bg-graphite p-5">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-paper">
                  {segment.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-mist">{segment.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
