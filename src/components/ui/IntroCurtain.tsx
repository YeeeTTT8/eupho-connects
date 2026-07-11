"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type Lenis from "lenis";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ease } from "@/lib/animation";

function getLenis(): Lenis | undefined {
  return (window as unknown as { __lenis?: Lenis }).__lenis;
}

/**
 * Full-screen load intro: locks scroll, counts 0 → 100 while the brand mark
 * rises, then wipes away as vertical curtain panels sweep upward — releasing
 * the page underneath.
 */
export default function IntroCurtain() {
  const reduced = usePrefersReducedMotion();
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  // Lock scroll to the top while the curtain is up.
  useEffect(() => {
    if (done) return;
    window.scrollTo(0, 0);
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      getLenis()?.start();
      document.body.style.overflow = "";
    };
  }, [done]);

  // Drive the 0 → 100 counter, then trigger the wipe.
  useEffect(() => {
    if (reduced) {
      setCount(100);
      const t = setTimeout(() => setDone(true), 350);
      return () => clearTimeout(t);
    }

    const duration = 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // expo-out easing on the number itself
      const eased = 1 - Math.pow(1 - p, 4);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const panels = 5;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[200]"
          aria-hidden
          initial={{ opacity: 1 }}
          exit={{ transition: { duration: 0.1 } }}
        >
          {/* Curtain panels that sweep up on exit */}
          <div className="absolute inset-0 flex">
            {Array.from({ length: panels }).map((_, i) => (
              <motion.div
                key={i}
                className="h-full flex-1 bg-bg"
                style={{ borderRight: "1px solid rgba(255,255,255,0.03)" }}
                initial={{ y: 0 }}
                exit={{
                  y: "-100%",
                  transition: {
                    duration: 0.9,
                    ease: ease.inOut,
                    delay: i * 0.08,
                  },
                }}
              />
            ))}
          </div>

          {/* Center brand + counter (fades before the wipe) */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center"
            exit={{ opacity: 0, transition: { duration: 0.4, ease: ease.out } }}
          >
            <div className="overflow-hidden">
              <motion.h1
                className="font-display display-md"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: ease.out, delay: 0.1 }}
              >
                Eupho<span className="text-gradient">Connects</span>
              </motion.h1>
            </div>

            <motion.span
              className="text-sm uppercase tracking-[0.35em] text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Feel the connection
            </motion.span>

            {/* Progress line */}
            <div className="mt-4 h-px w-56 max-w-[70vw] overflow-hidden bg-line">
              <motion.div
                className="h-full bg-[image:var(--grad-euphoria)]"
                style={{ width: `${count}%` }}
              />
            </div>
          </motion.div>

          {/* Big corner counter */}
          <div className="pointer-events-none absolute bottom-8 right-8 font-display text-6xl text-fg/80 sm:text-8xl">
            {count}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
