"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type Props = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  /** How strongly the element is pulled toward the pointer (0–1). */
  strength?: number;
};

/**
 * Magnetic hover: the element (and its label) drift toward the pointer while
 * hovered, then spring back on leave — a signature wibify interaction.
 */
export default function MagneticButton({
  children,
  href,
  className,
  onClick,
  strength = 0.4,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove = (e: React.PointerEvent) => {
    if (!fine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const Tag = (href ? motion.a : motion.button) as typeof motion.a;

  return (
    <Tag
      ref={ref as never}
      href={href}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={className}
      data-cursor
    >
      {children}
    </Tag>
  );
}
