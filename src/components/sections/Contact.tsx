"use client";

import KineticText from "@/components/motion/KineticText";
import MagneticButton from "@/components/motion/MagneticButton";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-36 text-center sm:py-48"
    >
      <div
        className="glow"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 620,
          height: 620,
          background:
            "radial-gradient(circle, rgba(124,92,255,0.55), rgba(34,211,238,0.15) 55%, transparent 72%)",
          opacity: 0.7,
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <h2 className="font-display display-lg">
          <KineticText text="Let's build something people feel." />
        </h2>
        <Reveal delay={1}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-muted">
            Have a brand to launch, a shoot to run, or a site to build? Tell us
            what you&apos;re working on — we&apos;ll take it from there.
          </p>
        </Reveal>
        <Reveal delay={2}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href="/contact"
              className="rounded-full bg-[image:var(--grad-euphoria)] px-10 py-5 text-base font-semibold text-bg"
            >
              Start a project →
            </MagneticButton>
            <MagneticButton
              href={`mailto:${site.email}`}
              className="rounded-full border border-line px-10 py-5 text-base font-medium text-fg transition-colors hover:bg-white/5"
            >
              {site.email}
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
