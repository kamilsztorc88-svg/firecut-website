import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { primaryCtas } from "@/data/cta";
import { siteConfig } from "@/lib/site-config";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-ink py-28">
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(226,35,26,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(226,35,26,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
      />
      <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-alarm/10 blur-3xl" aria-hidden />

      <Container className="relative max-w-2xl text-center">
        <Reveal>
          <h2 className="text-balance font-display text-3xl font-bold uppercase leading-[1.05] text-paper md:text-5xl">
            Potrzebujesz kompletnego rozwiązania PWP?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance text-base leading-relaxed text-mist">
            Prześlij dokumentację lub opisz obiekt. Przeanalizujemy zakres i zaproponujemy
            odpowiedni sposób realizacji.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="#konfigurator" variant="primary">
            {primaryCtas.wycenPwp}
          </Button>
          <Button href="#konfigurator" variant="outline">
            {primaryCtas.przeslijDokumentacje}
          </Button>
          <Button href={siteConfig.contact.phoneHref} variant="ghost">
            Zadzwoń do inżyniera
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
