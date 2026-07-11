"use client";

import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/animation";
import { projects } from "@/lib/content";

export default function ProjectGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-28">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        className="grid gap-5 sm:grid-cols-2"
      >
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href="#"
            variants={fadeUp}
            className={`group relative flex min-h-[46vh] flex-col justify-end overflow-hidden rounded-[2rem] border border-line p-8 ${
              i % 3 === 0 ? "sm:col-span-2" : ""
            }`}
            data-cursor
          >
            <div
              className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-110"
              style={{ background: p.grad }}
            />
            <div className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/15" />
            <div className="relative z-10 flex items-end justify-between">
              <div>
                <span className="rounded-full bg-black/30 px-3 py-1 text-xs uppercase tracking-widest text-white/90 backdrop-blur">
                  {p.tag}
                </span>
                <h2 className="mt-4 font-display text-3xl text-white sm:text-5xl">
                  {p.title}
                </h2>
              </div>
              <span className="font-display text-lg text-white/70">
                {p.year}
              </span>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
