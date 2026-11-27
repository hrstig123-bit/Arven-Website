"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll } from "motion/react";
import { useMotionValueEvent } from "motion/react";
import { useState } from "react";

import { EASE } from "@/lib/motion";

/** Floating return control — appears after the first viewport. */
export function BackToTop() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight * 0.85);
  });

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#top"
          aria-label="Back to top"
          className="fixed bottom-5 right-4 z-[50] flex size-11 items-center justify-center bg-espresso/90 text-ivory ring-1 ring-inset ring-ivory/25 backdrop-blur-sm transition-colors duration-500 ease-luxe hover:bg-walnut hover:ring-ivory/45 sm:bottom-7 sm:right-6"
          initial={
            reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, ease: EASE }}
          data-cursor="Top"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="h-2.5 w-5 -rotate-90"
          >
            <path d="M0 5h22.5M18.5 1l4 4-4 4" />
          </svg>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
