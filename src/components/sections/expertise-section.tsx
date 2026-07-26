import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { expertiseScope } from "@/data/expertise";
import { primaryCtas } from "@/data/cta";

export function ExpertiseSection() {
  return (
    <section id="ekspertyza" className="border-y border-steel bg-graphite py-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionLabel>Ekspertyza PWP</SectionLabel>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold uppercase leading-[1.05] text-paper md:text-4xl">
              Nie masz pewności, czy istniejący PWP działa prawidłowo?
            </h2>
            <p className="mt-5 max-w-md text-balance text-base leading-relaxed text-mist">
              Weryfikujemy zgodność instalacji z dokumentacją, sposób działania urządzeń
              wykonawczych, sygnalizację, ciągłość sterowania oraz rzeczywisty zakres wyłączenia
              zasilania.
            </p>
            <div className="mt-8">
              <Button href="#konfigurator" variant="primary">
                {primaryCtas.zlecEkspertyze}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {expertiseScope.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-md border border-steel bg-anthracite px-4 py-3 text-sm text-paper"
                >
                  <Icon name="check" className="h-4 w-4 shrink-0 text-alarm" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
