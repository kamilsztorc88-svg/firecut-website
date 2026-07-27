import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="uslugi" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Zakres usług"
            title="Co robimy"
            align="center"
            lead="Kompleksowa oferta obejmuje wyłączniki PWP i zestawy PWP — od projektu, przez uzgodnienie i produkcję, aż po montaż, uruchomienie oraz serwis."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={Math.min(i * 0.05, 0.3)}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
