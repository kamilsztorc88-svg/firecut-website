import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="proces" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading label="Jak wygląda realizacja" title="Od zapytania do serwisu" align="center" />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal key={step.step} delay={Math.min(i * 0.05, 0.3)}>
              <div className="flex h-full flex-col rounded-lg border border-steel bg-graphite p-6">
                <span className="font-display text-2xl font-bold text-alarm">
                  {String(step.step).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-sm font-semibold uppercase tracking-wide text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
