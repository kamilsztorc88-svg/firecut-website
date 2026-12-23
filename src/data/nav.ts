import type { NavLink } from "@/types/content";

/**
 * Adresy z prefiksem "/" działają zarówno na stronie głównej, jak i na
 * podstronach (np. /baza-wiedzy), gdzie samo "#uslugi" nie prowadziłoby nigdzie.
 * Link do strony głównej zapewnia logo, więc nie ma osobnej pozycji „Start”.
 */
export const navLinks: NavLink[] = [
  { label: "Usługi", href: "/#uslugi" },
  { label: "Dobór PWP", href: "/#dobor-pwp" },
  { label: "Dopuszczenie jednostkowe", href: "/#dopuszczenie-jednostkowe" },
  { label: "Ekspertyza", href: "/#ekspertyza" },
  { label: "Baza wiedzy", href: "/baza-wiedzy" },
  { label: "Realizacje", href: "/#realizacje" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontakt", href: "/#kontakt" },
];
