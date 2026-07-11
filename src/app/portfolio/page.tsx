import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ProjectGrid from "@/components/sections/ProjectGrid";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Portfolio — Eupho Connects",
  description:
    "Selected branding, photography, and web projects by Eupho Connects studio.",
};

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        eyebrow="Portfolio"
        title="Work we're"
        highlight="proud of"
        subtitle="A selection of brands we've shaped, shot, and built. Hover to feel the motion."
      />
      <ProjectGrid />
      <Contact />
    </main>
  );
}
