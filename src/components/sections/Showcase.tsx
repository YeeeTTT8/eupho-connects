"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import FlipText from "@/components/motion/FlipText";
import { projects } from "@/lib/content";

/**
 * Scroll-driven horizontal gallery of selected work: the section is pinned via
 * a tall wrapper and the track translates on scroll — a wibify-style sequence.
 */
export default function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-72%"]);

  return (
    <section id="work" ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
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

        <motion.div style={{ x }} className="flex gap-6 pl-6 will-change-transform">
          {projects.map((c) => (
            <Link
              key={c.title}
              href="/portfolio"
              className="relative flex h-[52vh] w-[78vw] shrink-0 flex-col justify-end overflow-hidden rounded-[2rem] border border-line p-8 sm:w-[46vw] lg:w-[34vw]"
              data-cursor
            >
              <div
                className="absolute inset-0 opacity-90 transition-transform duration-700 hover:scale-105"
                style={{ background: c.grad }}
              />
              <div className="absolute inset-0 bg-black/25" />
              <div className="relative z-10 flex items-end justify-between">
                <div>
                  <span className="rounded-full bg-black/30 px-3 py-1 text-xs uppercase tracking-widest text-white/90 backdrop-blur">
                    {c.tag}
                  </span>
                  <h3 className="mt-4 font-display text-3xl text-white sm:text-4xl">
                    {c.title}
                  </h3>
                </div>
                <span className="font-display text-lg text-white/70">
                  {c.year}
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
