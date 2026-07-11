import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/motion/Reveal";
import MagneticButton from "@/components/motion/MagneticButton";
import FlipText from "@/components/motion/FlipText";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — Eupho Connects",
  description:
    "Branding & identity, photography, web design & development, and content & social — four crafts, one studio.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Everything a brand needs"
        highlight="to be felt"
        subtitle="Four crafts under one roof — so your identity, imagery, and website all speak with one voice."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="flex flex-col divide-y divide-line border-y border-line">
          {services.map((s) => (
            <Reveal key={s.n}>
              <article className="group grid gap-8 py-12 md:grid-cols-12 md:py-16">
                <div className="md:col-span-1">
                  <span
                    className="font-display text-2xl"
                    style={{ color: s.accent }}
                  >
                    {s.n}
                  </span>
                </div>
                <div className="md:col-span-5">
                  <h2 className="font-display text-3xl transition-colors group-hover:text-[color:var(--neon)] sm:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 max-w-md text-muted">{s.detail}</p>
                </div>
                <div className="md:col-span-6">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {s.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-center gap-3 rounded-xl border border-line bg-bg-soft/40 px-4 py-3 text-sm"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: s.accent }}
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-20 flex flex-col items-center gap-6 text-center">
            <h3 className="font-display display-md">
              Not sure where to <span className="text-gradient">start</span>?
            </h3>
            <p className="max-w-lg text-muted">
              Most projects blend two or three of these. Tell us the goal and
              we&apos;ll shape the right mix.
            </p>
            <MagneticButton
              href="/contact"
              className="rounded-full bg-[image:var(--grad-euphoria)] px-8 py-4 text-sm font-semibold text-bg"
            >
              Start a project →
            </MagneticButton>
            <Link href="/portfolio" className="text-sm" data-cursor>
              <FlipText text="Or see the work →" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
