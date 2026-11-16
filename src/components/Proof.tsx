"use client";

import { useEffect, useRef } from "react";
import { proofStats, retainerMonths } from "@/lib/content";

/** Month pills light up one by one as the section crosses the viewport. */
export default function Proof() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const pills = Array.from(el.querySelectorAll<HTMLElement>(".months li"));
    const track = el.querySelector<HTMLElement>(".months")!;
    const nums = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lit = -1;

    const onScroll = () => {
      const r = track.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the row enters at the bottom, 1 by the time it reaches mid-screen.
      const p = Math.min(1, Math.max(0, (vh * 0.95 - r.top) / (vh * 0.5)));
      const n = reduced ? pills.length : Math.round(p * pills.length);
      if (n !== lit) {
        lit = n;
        pills.forEach((pill, i) => pill.classList.toggle("is-lit", i < n));
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const node = e.target as HTMLElement;
          const end = Number(node.dataset.count);
          if (reduced) {
            node.textContent = String(end);
            continue;
          }
          const t0 = performance.now();
          const step = (now: number) => {
            const k = Math.min(1, (now - t0) / 1100);
            node.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.6 },
    );
    nums.forEach((nEl) => io.observe(nEl));

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="proof" className="section proof" data-scene="proof" ref={root}>
      <div className="wrap">
        <p className="eyebrow" data-reveal><span className="mono">[05]</span> Proof · counted, not claimed</p>
        <h2 className="h2" data-reveal>One client. Twenty months. <em>Not one skipped.</em></h2>
        <p className="lede" data-reveal>
          Darsa Fine Jewellery has had a delivery from us every single month since April 2025.
          That is what a retainer is supposed to mean.
        </p>

        <ol className="months" aria-label="Months delivered for Darsa Fine Jewellery">
          {retainerMonths.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>

        <dl className="stats">
          {proofStats.map((s) => (
            <div className="stat" key={s.label} data-reveal>
              <dt><span data-count={s.value}>{s.value}</span>{s.suffix}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
