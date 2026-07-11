"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import IntroCurtain from "@/components/ui/IntroCurtain";
import { ease } from "@/lib/animation";

/** Shows the load intro only on the home route. */
export function ConditionalIntro() {
  const pathname = usePathname();
  if (pathname !== "/") return null;
  return <IntroCurtain />;
}

/** Fades/rises each route's content on navigation. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.5, ease: ease.out }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
