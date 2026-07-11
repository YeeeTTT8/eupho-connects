/** Shared site metadata & navigation for Eupho Connects (creative studio). */

export const site = {
  name: "Eupho Connects",
  tagline: "A creative & marketing studio",
  email: "hello@euphoconnects.studio",
};

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
