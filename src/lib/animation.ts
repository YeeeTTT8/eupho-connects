import type { Variants } from "framer-motion";

/** Wibify-style expressive easing curves. */
export const ease = {
  out: [0.16, 1, 0.3, 1] as const, // expo-out — smooth settle
  inOut: [0.83, 0, 0.17, 1] as const, // expo-in-out
  soft: [0.22, 1, 0.36, 1] as const,
};

/** Clip-mask + rise reveal for text lines and blocks. */
export const revealVariants: Variants = {
  hidden: { y: "110%" },
  show: (i: number = 0) => ({
    y: "0%",
    transition: { duration: 0.9, ease: ease.out, delay: i * 0.06 },
  }),
};

/** Fade + rise for generic blocks. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: ease.out, delay: i * 0.08 },
  }),
};

/** Staggered container. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/** Split a string into words, preserving spaces for kinetic text. */
export function splitWords(text: string): string[] {
  return text.split(/(\s+)/).filter((w) => w.length > 0);
}
