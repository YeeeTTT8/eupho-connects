import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import FaqAccordion from "@/components/sections/FaqAccordion";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "FAQ — Eupho Connects",
  description:
    "Answers to common questions about working with Eupho Connects — scope, pricing, timelines, and process.",
};

export default function FaqPage() {
  return (
    <main>
      <PageHero
        eyebrow="FAQ"
        title="Questions,"
        highlight="answered"
        subtitle="Everything you might want to know before we start. Still curious? Just ask."
      />
      <FaqAccordion />
      <Contact />
    </main>
  );
}
