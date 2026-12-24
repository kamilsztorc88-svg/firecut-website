import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icons";
import { productionSteps } from "@/data/production";

export function ProductionSection() {
  return (
    <section className="border-y border-steel bg-graphite py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <SectionHeading label="Produkcja" title="Od projektu do gotowego urządzenia" />
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
                {productionSteps.map((s) => (
                  <li key={s.label} className="flex items-center gap-2.5 text-sm text-mist">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-alarm" />
                    {s.label}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-balance text-sm leading-relaxed text-mist-dim">
                Każdy układ jest wykonywany zgodnie z zatwierdzoną konfiguracją i dokumentacją
                konkretnego zadania.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-steel">
              <Image
                src="/photos/pwp-wnetrze-rozdzielnicy.jpg"
                alt="Wnętrze rozdzielnicy przeciwpożarowego wyłącznika prądu: rozłącznik i opisane zaciski zasilania"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 480px, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
