"use client";

import KineticText from "@/components/motion/KineticText";
import Reveal from "@/components/motion/Reveal";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32 sm:py-40">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-3">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              (02) — The studio
            </span>
          </Reveal>
        </div>

        <div className="md:col-span-9">
          <h2 className="font-display display-md max-w-4xl">
            <KineticText text="We're a small, senior team of designers, photographers, and developers who make brands feel unmistakably alive." />
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <Reveal delay={0}>
              <p className="text-lg text-muted">
                Most studios hand you a logo and walk away. We stay through the
                whole story — identity, imagery, and the website that ties it
                together — so every touchpoint feels like one brand.
              </p>
            </Reveal>
            <Reveal delay={1}>
              <p className="text-lg text-muted">
                We obsess over craft and motion, but we design for outcomes:
                more attention, more trust, more sales. Beautiful work that also
                works — that's the whole point.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
