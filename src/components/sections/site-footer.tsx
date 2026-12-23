import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { Icon } from "@/components/ui/icons";
import { TrackedLink } from "@/components/ui/tracked-link";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/data/services";
import { analyticsEvents } from "@/lib/analytics";

function SocialLink({ href, label }: { href: string; label: string }) {
  const isPlaceholder = href.startsWith("[");

  if (isPlaceholder) {
    return (
      <span
        className="cursor-not-allowed text-xs uppercase text-mist-dim"
        title="Link do uzupełnienia"
      >
        {label}
      </span>
    );
  }

  return (
    <a href={href} className="text-xs uppercase text-mist hover:text-alarm">
      {label}
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer id="kontakt" className="border-t border-steel bg-graphite pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist">
              {siteConfig.name} — projekt, produkcja, montaż i uruchomienie przeciwpożarowych
              wyłączników prądu PWP. Rozwiązania na urządzeniach z dokumentacją CNBOP oraz w
              formule dopuszczenia jednostkowego. Realizacje na terenie całej Polski.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm text-mist">
              <TrackedLink
                event={analyticsEvents.phoneClick}
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-paper"
              >
                <Icon name="phone" className="h-4 w-4 text-alarm" />
                {siteConfig.contact.phone}
              </TrackedLink>
              <TrackedLink
                event={analyticsEvents.emailClick}
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2.5 hover:text-paper"
              >
                <Icon name="mail" className="h-4 w-4 text-alarm" />
                {siteConfig.contact.email}
              </TrackedLink>
              <p className="flex items-center gap-2.5">
                <Icon name="shield" className="h-4 w-4 text-alarm" />
                {siteConfig.contact.address}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-dim">Usługi</h3>
            <ul className="mt-5 flex flex-col gap-2.5">
              {services.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link href="/#uslugi" className="text-sm text-mist hover:text-paper">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist-dim">Firma</h3>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm text-mist">
              <li>{siteConfig.company.legalName}</li>
              <li>NIP: {siteConfig.company.nip}</li>
              <li>REGON: {siteConfig.company.regon}</li>
              <li>KRS: {siteConfig.company.krs}</li>
            </ul>
            <div className="mt-5 flex gap-4">
              <SocialLink href={siteConfig.social.linkedin} label="LinkedIn" />
              <SocialLink href={siteConfig.social.youtube} label="YouTube" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-steel py-8 text-xs text-mist-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.company.legalName}. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <Link href="/baza-wiedzy" className="hover:text-paper">
              Baza wiedzy
            </Link>
            <a href="/polityka-prywatnosci" className="hover:text-paper">
              Polityka prywatności
            </a>
            <a href="/polityka-prywatnosci#cookies" className="hover:text-paper">
              Pliki cookies
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
