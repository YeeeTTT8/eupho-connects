"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import { ease } from "@/lib/animation";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return unsub;
  }, [rounded]);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: 1.8, ease: ease.out });
      return controls.stop;
    }
  }, [inView, to, count]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const STATS = [
  { value: 120, suffix: "+", label: "Projects shipped" },
  { value: 40, suffix: "+", label: "Brands built" },
  { value: 9, suffix: "yrs", label: "Studio experience" },
  { value: 98, suffix: "%", label: "Client re-hire rate" },
];

const STEPS = [
  { n: "01", t: "Discover", d: "We dig into your brand, audience, and goals — then align on what success actually looks like." },
  { n: "02", t: "Craft", d: "Design, shoot, and build in tight loops, sharing work early and often so nothing's a surprise." },
  { n: "03", t: "Launch & grow", d: "We ship, measure, and keep iterating — with content and campaigns to carry the momentum." },
];

export default function Process() {
  return (
    <section id="process" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      {/* Stats */}
      <div className="grid gap-8 border-y border-line py-14 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i}>
            <div>
              <div className="font-display text-5xl text-gradient sm:text-6xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm uppercase tracking-widest text-muted">
                {s.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Steps */}
      <div className="mt-24">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-muted">
            (04) — How we work
          </span>
        </Reveal>
        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: ease.out, delay: i * 0.12 }}
              className="bg-bg-soft/80 p-8 sm:p-10"
            >
              <span className="font-display text-4xl text-gradient">
                {step.n}
              </span>
              <h3 className="mt-6 font-display text-2xl">{step.t}</h3>
              <p className="mt-3 text-muted">{step.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
