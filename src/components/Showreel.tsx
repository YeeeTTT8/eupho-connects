"use client";

import { useEffect, useState } from "react";
import Img from "./Img";
import { drivePlayer } from "@/lib/media";

type ReelItem = { id: string; title: string; client: string; wide?: boolean; poster: string };
type StillItem = { id: string; caption: string; kind: string; src: string; full: string };
type Mark = { id: string; name: string; src: string };
type Open = { kind: "video"; id: string; wide?: boolean; label: string } | { kind: "image"; src: string; label: string } | null;

export default function Showreel({ reels, stills, marks }: { reels: ReelItem[]; stills: StillItem[]; marks: Mark[] }) {
  const [open, setOpen] = useState<Open>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="reels" className="section showreel" data-scene="reels">
      <div className="wrap">
        <p className="eyebrow" data-reveal><span className="mono">[03]</span> Showreel · press play</p>
        <h2 className="h2" data-reveal>Don’t take our word. <em>Watch.</em></h2>
      </div>

      <div className="reels" data-reveal>
        {reels.map((r, i) => (
          <button
            type="button"
            key={r.id}
            className={`reel${r.wide ? " reel--wide" : ""}`}
            onClick={() => setOpen({ kind: "video", id: r.id, wide: r.wide, label: `${r.client}: ${r.title}` })}
            aria-label={`Play ${r.title}, ${r.client}`}
          >
            <Img src={r.poster} className="reel__img" />
            <span className="reel__num mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="reel__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span className="reel__meta">
              <strong>{r.title}</strong>
              <span>{r.client}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="wrap">
        <h3 className="showreel__sub" data-reveal>Stills, posts and packaging</h3>
        <div className="stills">
          {stills.map((s, i) => (
            <button
              type="button"
              key={s.id + i}
              className={`still still--${s.kind}`}
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 0.07}s` }}
              onClick={() => setOpen({ kind: "image", src: s.full, label: s.caption })}
              aria-label={`Open ${s.caption}`}
            >
              <Img src={s.src} className="still__img" />
              <span className="still__cap">{s.caption}</span>
            </button>
          ))}
        </div>

        <h3 className="showreel__sub" data-reveal>Ten marks, one family</h3>
        <ul className="marks" data-reveal>
          {marks.map((m) => (
            <li key={m.id}>
              <button type="button" className="mark" onClick={() => setOpen({ kind: "image", src: m.src, label: `${m.name} logo` })} aria-label={`Open ${m.name} logo`}>
                <Img src={m.src} className="mark__img" />
                <span>{m.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.label} onClick={() => setOpen(null)}>
          <button type="button" className="lightbox__close" aria-label="Close" autoFocus onClick={() => setOpen(null)}>✕</button>
          <div className={`lightbox__frame${open.kind === "video" ? (open.wide ? " is-wide" : " is-tall") : ""}`} onClick={(e) => e.stopPropagation()}>
            {open.kind === "video" ? (
              <iframe src={drivePlayer(open.id)} title={open.label} allow="autoplay; fullscreen" allowFullScreen />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={open.src} alt={open.label} referrerPolicy="no-referrer" />
            )}
          </div>
          <p className="lightbox__label">{open.label}</p>
        </div>
      )}
    </section>
  );
}
