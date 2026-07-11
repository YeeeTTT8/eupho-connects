"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * A blend-mode cursor dot that trails the pointer with spring physics and
 * grows when hovering interactive elements ([data-cursor] / a / button).
 */
export default function CustomCursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const size = useMotionValue(14);

  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });
  const ssize = useSpring(size, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (!fine) return;
    document.body.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [data-cursor]");
      size.set(interactive ? 52 : 14);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [fine, x, y, size]);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden
      className="cursor-dot"
      style={{
        x: sx,
        y: sy,
        width: ssize,
        height: ssize,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  );
}
