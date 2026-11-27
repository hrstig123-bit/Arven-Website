"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";

/** Thin top progress line — calm reading of scroll depth. */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-px origin-left bg-champagne/80"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
