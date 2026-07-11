"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import MagneticButton from "@/components/motion/MagneticButton";
import MenuOverlay from "@/components/sections/MenuOverlay";
import { site } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-4"
      >
        <div
          className={`mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-line p-1.5 pl-2 transition-all duration-500 ${
            scrolled ? "bg-bg-soft/80 backdrop-blur-xl" : "bg-bg-soft/50 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-full px-2 py-1"
            data-cursor
          >
            <span
              className="grid h-7 w-7 place-items-center rounded-lg text-bg"
              style={{ background: "var(--grad-euphoria)" }}
              aria-hidden
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 20L9 4l3 9 3-9 5 16"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="hidden font-display text-base tracking-tight sm:inline">
              Eupho<span className="text-gradient">Connects</span>
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <MagneticButton
              href="/contact"
              className="rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition-colors hover:bg-white"
            >
              Start a project →
            </MagneticButton>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-neon"
              data-cursor
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className="absolute left-0 h-0.5 w-full rounded-full bg-fg transition-all duration-300"
                  style={{
                    top: menuOpen ? "6px" : "0px",
                    transform: menuOpen ? "rotate(45deg)" : "none",
                  }}
                />
                <span
                  className="absolute left-0 top-1.5 h-0.5 w-full rounded-full bg-fg transition-all duration-300"
                  style={{ opacity: menuOpen ? 0 : 1 }}
                />
                <span
                  className="absolute left-0 h-0.5 w-full rounded-full bg-fg transition-all duration-300"
                  style={{
                    top: menuOpen ? "6px" : "12px",
                    transform: menuOpen ? "rotate(-45deg)" : "none",
                  }}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MenuOverlay
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        active={isActive}
      />

      <span className="sr-only">{site.name} navigation</span>
    </>
  );
}
