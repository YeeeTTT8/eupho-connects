"use client";

import { motion } from "framer-motion";
import { revealVariants, splitWords } from "@/lib/animation";

type Props = {
  text: string;
  className?: string;
  /** Delay between words. */
  stagger?: number;
  once?: boolean;
};

/**
 * Kinetic display type: each word sits inside an overflow-clipped mask and
 * rises into place with a staggered expo-out curve when scrolled into view.
 */
export default function KineticText({
  text,
  className,
  stagger = 0.055,
  once = true,
}: Props) {
  const words = splitWords(text);

  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: stagger }}
    >
      {words.map((word, i) =>
        word.trim() === "" ? (
          <span key={i}> </span>
        ) : (
          <span
            key={i}
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "top",
            }}
          >
            <motion.span
              style={{ display: "inline-block" }}
              variants={revealVariants}
              custom={i}
            >
              {word}
            </motion.span>
          </span>
        )
      )}
    </motion.span>
  );
}
