"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import FlipText from "@/components/motion/FlipText";
import { projects } from "@/lib/content";

function Header() {
  return (
    <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between px-6">
      <div>
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-muted">
            (03) — Selected work
          </span>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-4 font-display display-md">
            Brands we&apos;ve <span className="text-gradient">built</span>
          </h2>
        </Reveal>
      </div>
      <Reveal delay={2}>
        <Link
          href="/portfolio"
          className="hidden text-sm font-medium sm:block"
          data-cursor
        >
          <FlipText text="Full portfolio →" />
        </Link>
      </Reveal>
    </div>
  );
}

function Card({
  project,
  className,
}: {
  project: (typeof projects)[number];
  className?: string;
}) {
  return (
    <Link
      href="/portfolio"
      className={`group relative flex shrink-0 flex-col justify-end overflow-hidden rounded-[2rem] border border-line p-8 ${className ?? ""}`}
      data-cursor
    >
      <div
        className="absolute inset-0 opacity-90 transition-transform duration-700 group-hover:scale-105"
        style={{ background: project.grad }}
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="relative z-10 flex items-end justify-between">
        <div>
          <span className="rounded-full bg-black/30 px-3 py-1 text-xs uppercase tracking-widest text-white/90 backdrop-blur">
            {project.tag}
          </span>
          <h3 className="mt-4 font-display text-2xl text-white sm:text-4xl">
            {project.title}
          </h3>
        </div>
        <span className="font-display text-lg text-white/70">
          {project.year}
        </span>
      </div>
    </Link>
  );
}

/** Desktop: pinned horizontal scroll driven by page scroll. */
function DesktopShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-72%"]);

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Header />
        <motion.div style={{ x }} className="flex gap-6 pl-6 will-change-transform">
          {projects.map((p) => (
            <Card
              key={p.title}
              project={p}
              className="h-[52vh] w-[46vw] lg:w-[34vw]"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Mobile: a normal-height section with a natively swipeable, snap carousel.
 * No scroll-jacking, so vertical page scroll is never trapped.
 */
function MobileShowcase() {
  return (
    <section className="relative py-20">
      <Header />
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {projects.map((p) => (
          <Card
            key={p.title}
            project={p}
            className="h-[62vw] w-[82vw] snap-center"
          />
        ))}
      </div>
      <p className="mt-4 px-6 text-xs uppercase tracking-[0.2em] text-muted">
        Swipe →
      </p>
    </section>
  );
}

export default function Showcase() {
  // CSS-driven switch (reliable across browsers, no JS timing): the pinned
  // horizontal scroll only exists at md+; on mobile it's display:none so it
  // adds no height and can never trap vertical touch scrolling.
  return (
    <div id="work">
      <div className="hidden md:block">
        <DesktopShowcase />
      </div>
      <div className="md:hidden">
        <MobileShowcase />
      </div>
    </div>
  );
}
