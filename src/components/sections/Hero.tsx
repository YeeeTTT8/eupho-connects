"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Scene3D from "@/components/three/Scene3D";
import MagneticButton from "@/components/motion/MagneticButton";
import { ease } from "@/lib/animation";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax the copy up and fade as you leave the hero.
  const y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const line = {
    hidden: { y: "110%" },
    show: (i: number) => ({
      y: "0%",
      transition: { duration: 1, ease: ease.out, delay: 0.3 + i * 0.12 },
    }),
  };

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Dark base — always present so a dropped WebGL context never
          exposes a white/empty canvas behind the copy. */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, #0d0c1d 0%, #06060b 60%)",
        }}
      />

      {/* 3D backdrop */}
      <div className="absolute inset-0 z-0">
        <Scene3D />
      </div>

      {/* Atmosphere glows */}
      <div
        className="glow"
        style={{
          top: "10%",
          left: "8%",
          width: 380,
          height: 380,
          background: "radial-gradient(circle, var(--violet), transparent 70%)",
        }}
      />
      <div
        className="glow"
        style={{
          bottom: "6%",
          right: "10%",
          width: 320,
          height: 320,
          background: "radial-gradient(circle, var(--cyan), transparent 70%)",
        }}
      />

      {/* Copy */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto max-w-6xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: ease.out }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-bg-soft/40 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neon" />
          Creative &amp; marketing studio
        </motion.p>

        <h1 className="font-display display-xl">
          {["We brand,", "shoot & build"].map((l, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className={i === 1 ? "block text-gradient" : "block"}
                variants={line}
                custom={i}
                initial="hidden"
                animate="show"
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: ease.out }}
          className="mx-auto mt-8 max-w-xl text-balance text-base text-muted sm:text-lg"
        >
          Eupho Connects is a creative studio crafting brands, campaign
          photography, and immersive websites for companies that want to be
          felt — not just seen.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: ease.out }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="/contact"
            className="rounded-full bg-[image:var(--grad-euphoria)] px-8 py-4 text-sm font-semibold text-bg"
          >
            Start a project →
          </MagneticButton>
          <MagneticButton
            href="/portfolio"
            className="rounded-full border border-line px-8 py-4 text-sm font-medium text-fg transition-colors hover:bg-white/5"
          >
            View our work
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[11px] uppercase tracking-[0.3em] text-muted"
      >
        <span className="flex flex-col items-center gap-2">
          Scroll
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-8 w-px bg-gradient-to-b from-fg to-transparent"
          />
        </span>
      </motion.div>
    </section>
  );
}
