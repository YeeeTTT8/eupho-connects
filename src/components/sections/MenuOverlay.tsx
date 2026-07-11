"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, site } from "@/lib/site";
import { ease } from "@/lib/animation";
import FlipText from "@/components/motion/FlipText";

type Props = {
  open: boolean;
  onClose: () => void;
  active: (href: string) => boolean;
};

const links = [{ label: "Home", href: "/" }, ...navItems];

/** Fullscreen navigation overlay with big white → neon-purple links. */
export default function MenuOverlay({ open, onClose, active }: Props) {
  // Lock body scroll while open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col bg-bg/95 backdrop-blur-2xl"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: ease.inOut }}
        >
          {/* Atmosphere */}
          <div
            className="glow"
            style={{
              top: "20%",
              right: "12%",
              width: 460,
              height: 460,
              background: "radial-gradient(circle, var(--neon), transparent 70%)",
              opacity: 0.35,
            }}
          />

          <nav className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center gap-2 px-6 sm:px-10">
            {links.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{
                  duration: 0.7,
                  ease: ease.out,
                  delay: open ? 0.15 + i * 0.07 : 0,
                }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="group inline-flex items-center font-display display-lg leading-[1.05]"
                  data-cursor
                >
                  <span className="mr-4 align-middle text-base text-muted">
                    0{i + 1}
                  </span>
                  <FlipText text={item.label} />
                  {active(item.href) && (
                    <span className="ml-4 inline-block h-3 w-3 rounded-full bg-neon align-middle" />
                  )}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-2 border-t border-line px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-10"
          >
            <span>{site.tagline}</span>
            <a
              href={`mailto:${site.email}`}
              onClick={onClose}
              data-cursor
            >
              <FlipText text={site.email} />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
