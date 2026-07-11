"use client";

import { motion } from "framer-motion";
import { ease } from "@/lib/animation";

type Props = {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
};

/** Shared inner-page hero: kinetic title with atmospheric glows. */
export default function PageHero({ eyebrow, title, highlight, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-40 sm:pt-48">
      <div
        className="glow"
        style={{
          top: "-10%",
          left: "20%",
          width: 460,
          height: 460,
          background: "radial-gradient(circle, var(--violet), transparent 70%)",
          opacity: 0.4,
        }}
      />
      <div
        className="glow"
        style={{
          top: "0%",
          right: "10%",
          width: 380,
          height: 380,
          background: "radial-gradient(circle, var(--neon), transparent 70%)",
          opacity: 0.3,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: ease.out }}
          className="mb-6 text-xs uppercase tracking-[0.3em] text-muted"
        >
          {eyebrow}
        </motion.p>

        <h1 className="font-display display-lg max-w-5xl">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, ease: ease.out, delay: 0.1 }}
            >
              {title}{" "}
              {highlight && <span className="text-gradient">{highlight}</span>}
            </motion.span>
          </span>
        </h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: ease.out, delay: 0.35 }}
            className="mt-8 max-w-2xl text-lg text-muted"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
