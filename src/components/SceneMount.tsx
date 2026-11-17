"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { measure, scrollState, update } from "@/lib/scroll";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Fixed full-viewport WebGL layer + the scroll/pointer listeners that feed it. */
export default function SceneMount() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setRM = () => (scrollState.reducedMotion = mq.matches);
    setRM();
    mq.addEventListener("change", setRM);

    measure();
    const onScroll = () => update();
    const onResize = () => measure();
    const onPointer = (e: PointerEvent) => {
      scrollState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    // Fonts and late layout change section offsets.
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);

    setReady(hasWebGL());
    return () => {
      mq.removeEventListener("change", setRM);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="scene" aria-hidden="true">
      <div className="scene__fallback" />
      {ready && <Scene />}
    </div>
  );
}
