// ─── Shared TypeScript interfaces for the Nexcent app ────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface NavAction {
  label: string;
  href: string;
  variant: "solid" | "ghost";
}

export interface Slide {
  src: string;
  alt: string;
}

export interface ClientLogo {
  src: string;
  alt: string;
}

export interface ServiceCard {
  icon: string;
  title: [string, string];
  description: string;
}

export interface FeatureItem {
  id: string;
  image: string;
  title: string;
  body: string;
  button: string;
}

export interface StatItem {
  icon: string;
  value: string;
  label: string;
}

export interface BlogPost {
  image: string;
  title: string;
}

export type IconName = "users" | "building" | "handshake" | "calendar" | "creditCard";
