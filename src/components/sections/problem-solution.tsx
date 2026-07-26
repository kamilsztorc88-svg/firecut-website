import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { SignalFlow } from "@/components/ui/signal-flow";

export function ProblemSolution() {
  return (
    <section id="problem" className="border-y border-steel bg-graphite py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Dlaczego to nie jest tylko przycisk"
            title="PWP to nie tylko czerwony przycisk"
            lead="Poprawne działanie PWP wymaga analizy całego układu zasilania, sposobu wyłączenia energii, zasilania urządzeń pożarowych, lokalizacji elementów wykonawczych oraz zgodności z dokumentacją i scenariuszem pożarowym."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <p className="max-w-3xl text-balance text-base leading-relaxed text-mist">
            Nieprawidłowo zaprojektowany PWP może nie odłączyć wszystkich wymaganych obwodów albo
            wyłączyć urządzenia, które podczas pożaru powinny pozostać zasilane. Dlatego zaczynamy
            od analizy obiektu, a nie od doboru samego przycisku.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-16 rounded-lg border border-steel bg-anthracite p-8 md:p-12">
          <SignalFlow />
        </Reveal>
      </Container>
    </section>
  );
}
