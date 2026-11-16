"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { navLinks } from "@/lib/content";
import { scrollState } from "@/lib/scroll";

export default function Nav({ logo = null }: { logo?: string | null }) {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${scrollState.progress})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="nav">
        <a href="#top" className="nav__brand" onClick={() => setOpen(false)}>
          <Logo src={logo} />
          <span>Eupho Connects</span>
        </a>
        <a href="#contact" className="btn btn--sm nav__cta" onClick={() => setOpen(false)}>
          Start a project <span className="btn__arrow">→</span>
        </a>
        <button
          type="button"
          className={`nav__burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <div className="nav__progress" ref={bar} />
      </header>

      <div className={`menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav className="menu__inner">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="menu__link"
              style={{ transitionDelay: `${0.05 + i * 0.05}s` }}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
          <div className="menu__foot">
            <span>Reels · Shoots · Social · Web · Packaging</span>
          </div>
        </nav>
      </div>
    </>
  );
}
