export type IconKey =
  | "quote"
  | "select"
  | "blueprint"
  | "agreement"
  | "audit"
  | "certificate"
  | "factory"
  | "install"
  | "service"
  | "shield"
  | "signal"
  | "power"
  | "phone"
  | "mail"
  | "upload"
  | "check";

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceTile {
  slug: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface ComparisonPath {
  title: string;
  audience: string;
  benefits: string[];
}

export interface Segment {
  title: string;
  description: string;
}

export interface WhyUsItem {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface VideoItem {
  slug: string;
  src: string;
  title: string;
  description: string;
  category: "produkcja" | "montaz" | "testy" | "uruchomienie" | "modernizacja" | "realizacje";
}

export interface ExpertiseScopeItem {
  label: string;
}

export interface TrustIndicator {
  label: string;
}
