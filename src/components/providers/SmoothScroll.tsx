"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Wraps the app in a Lenis smooth-scroll instance and drives GSAP
 * ScrollTrigger from Lenis' RAF loop so pinned/scroll-linked animations
 * stay in sync with the eased scroll position (the wibify.agency feel).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      // lerp gives frame-rate-independent inertial smoothing — the
      // "butter smooth" momentum feel. Lower = silkier / more glide.
      lerp: 0.055,
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Start locked; the intro curtain releases it when it finishes.
    // (If no intro runs, it's started again immediately below.)
    lenis.start();

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Expose for other components that want to programmatically scroll.
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
