"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animation";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "span";
};

/** Fade + rise a block into view when it scrolls into the viewport. */
export default function Reveal({
  children,
  className,
  delay = 0,
  once = true,
  as = "div",
}: Props) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </MotionTag>
  );
}
