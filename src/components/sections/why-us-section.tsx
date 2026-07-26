import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icons";
import { whyUs } from "@/data/why-us";

export function WhyUsSection() {
  return (
    <section className="border-y border-steel bg-graphite py-24">
      <Container>
        <Reveal>
          <SectionHeading label="Przewagi" title="Dlaczego my" align="center" />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={Math.min(i * 0.04, 0.3)}>
              <div className="flex h-full flex-col gap-3 rounded-lg border border-steel bg-anthracite p-6">
                <Icon name="shield" className="h-6 w-6 text-alarm" />
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-paper">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-mist">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
