"use client";

import { useEffect, useRef } from "react";
import type { Client } from "@/lib/content";
import { scrollState } from "@/lib/scroll";
import Img from "./Img";

type Item = Client & { image: string | null };

/**
 * A ring of client cards in CSS 3D. The section is several screens tall and
 * its stage is sticky, so scrolling turns the ring one client at a time.
 */
export default function WorkOrbit({ items }: { items: Item[] }) {
  const n = items.length;
  const section = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = section.current!;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".orbit__card"));
    const theta = 360 / n;
    let radius = 600;
    let raf = 0;
    let rot = 0;
    let active = -1;

    const layout = () => {
      const cw = cards[0]?.offsetWidth ?? 320;
      radius = Math.round((cw / (2 * Math.tan(Math.PI / n))) * 1.16);
      el.style.setProperty("--orbit-r", `${radius}px`);
      cards.forEach((c, i) => {
        c.style.transform = `rotateY(${i * theta}deg) translateZ(${radius}px)`;
      });
    };

    const tick = () => {
      const p = scrollState.local.work ?? 0;
      const targetRot = p * (n - 1) * theta;
      rot += (targetRot - rot) * (scrollState.reducedMotion ? 1 : 0.11);
      if (ring.current) {
        ring.current.style.transform = `translateZ(${-radius}px) rotateX(-5deg) rotateY(${-rot}deg)`;
      }
      const idx = Math.min(n - 1, Math.max(0, Math.round(rot / theta)));
      for (let i = 0; i < n; i++) {
        // Angular distance from the front, in card steps.
        const dist = Math.abs(i - rot / theta);
        cards[i].style.opacity = String(Math.max(0, 1 - dist * 0.42));
      }
      if (idx !== active) {
        active = idx;
        cards.forEach((c, i) => c.classList.toggle("is-active", i === idx));
        scrollState.accent = items[idx].accent;
        if (count.current) count.current.textContent = String(idx + 1).padStart(2, "0");
      }
      if (fill.current) fill.current.style.transform = `scaleX(${p})`;
      raf = requestAnimationFrame(tick);
    };

    layout();
    window.addEventListener("resize", layout);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", layout);
      cancelAnimationFrame(raf);
    };
  }, [items, n]);

  return (
    <section
      id="work"
      className="orbit"
      data-scene="work"
      ref={section}
      style={{ height: `${100 + n * 42}vh` }}
    >
      <div className="orbit__stage">
        <div className="orbit__head">
          <p className="eyebrow"><span className="mono">[02]</span> The archive · 2025 — 2026</p>
          <h2 className="h2">Real brands. <em>Real months.</em></h2>
        </div>

        <div className="orbit__viewport">
          <div className="orbit__ring" ref={ring}>
            {items.map((c, i) => (
              <article
                className="orbit__card"
                key={c.slug}
                style={{ ["--accent" as string]: c.accent }}
              >
                {c.image && <Img src={c.image} className="orbit__img" />}
                {!c.image && <span className="orbit__ghost" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>}
                <div className="orbit__top">
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  <span>{c.period}</span>
                </div>
                <div className="orbit__body">
                  <p className="orbit__cat">{c.category}</p>
                  <h3 className="orbit__name">{c.name}</h3>
                  <p className="orbit__sum">{c.summary}</p>
                </div>
                <ul className="orbit__tags">
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="orbit__foot">
          <span className="mono"><span ref={count}>01</span> / {String(n).padStart(2, "0")}</span>
          <div className="orbit__bar"><div ref={fill} /></div>
          <span className="orbit__hint">Keep scrolling</span>
        </div>
      </div>
    </section>
  );
}
