"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import FlipText from "@/components/motion/FlipText";
import { fadeUp, stagger } from "@/lib/animation";
import { services } from "@/lib/content";

export default function Features() {
  return (
    <section
      id="services"
      className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36"
    >
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal>
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              (01) — What we do
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-4 font-display display-md">
              Four crafts, <span className="text-gradient">one studio</span>.
            </h2>
          </Reveal>
        </div>
        <Reveal delay={2}>
          <Link href="/services" className="text-sm font-medium" data-cursor>
            <FlipText text="All services →" />
          </Link>
        </Reveal>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        className="grid gap-5 sm:grid-cols-2"
      >
        {services.map((f) => (
          <motion.div key={f.n} variants={fadeUp}>
            <Link
              href="/services"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg-soft/40 p-8 transition-transform duration-300 hover:-translate-y-1.5 sm:p-10"
              data-cursor
            >
              <div
                className="glow opacity-0 transition-opacity duration-500 group-hover:opacity-40"
                style={{
                  top: -60,
                  right: -60,
                  width: 220,
                  height: 220,
                  background: `radial-gradient(circle, ${f.accent}, transparent 70%)`,
                }}
              />
              <div className="relative z-10">
                <span
                  className="font-display text-sm"
                  style={{ color: f.accent }}
                >
                  {f.n}
                </span>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl">
                  {f.title}
                </h3>
                <p className="mt-3 max-w-md text-muted">{f.blurb}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
