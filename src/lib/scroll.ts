// A tiny shared store the DOM writes and the WebGL scene reads every frame.
// Kept outside React so scrolling never triggers a re-render.

type Section = { id: string; top: number; height: number };

export const scrollState = {
  y: 0,
  vh: 1,
  vw: 1,
  progress: 0,
  /** How much of the viewport each scene section currently fills, 0..1. */
  weights: {} as Record<string, number>,
  /** Progress through each section's own scroll distance, 0..1. */
  local: {} as Record<string, number>,
  pointer: { x: 0, y: 0 },
  accent: "#8B5CF6",
  reducedMotion: false,
};

let sections: Section[] = [];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function measure() {
  scrollState.vh = window.innerHeight;
  scrollState.vw = window.innerWidth;
  sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]")).map((el) => {
    const r = el.getBoundingClientRect();
    return { id: el.dataset.scene as string, top: r.top + window.scrollY, height: r.height };
  });
  update();
}

export function update() {
  const s = scrollState;
  s.y = window.scrollY;
  const max = document.documentElement.scrollHeight - s.vh;
  s.progress = max > 0 ? clamp(s.y / max) : 0;
  for (const sec of sections) {
    const overlap = Math.min(s.y + s.vh, sec.top + sec.height) - Math.max(s.y, sec.top);
    s.weights[sec.id] = clamp(overlap / s.vh);
    s.local[sec.id] = clamp((s.y - sec.top) / Math.max(1, sec.height - s.vh));
  }
}
