"use client";

import type { PointerEvent } from "react";
import { services } from "@/lib/content";

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
  el.style.setProperty("--mx", `${((x + 0.5) * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${((y + 0.5) * 100).toFixed(1)}%`);
}

function reset(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export default function ServiceGrid() {
  return (
    <div className="services">
      {services.map((s, i) => (
        <div className="services__cell" key={s.num} data-reveal style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
          <article className="service" onPointerMove={tilt} onPointerLeave={reset}>
            <span className="mono service__num">{s.num}</span>
            <h3 className="service__title">{s.title}</h3>
            <p className="service__desc">{s.description}</p>
            <ul className="service__list">
              {s.bullets.map((b) => (
                <li key={b}><span aria-hidden="true">✦</span>{b}</li>
              ))}
            </ul>
            <p className="service__proof">{s.proof}</p>
          </article>
        </div>
      ))}
    </div>
  );
}
