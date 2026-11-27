"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";

import { experience, useExperience } from "@/lib/experience-store";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * Desktop-only contextual cursor. Hidden on touch / reduced motion.
 * Activate with `data-cursor="Explore"` on interactive regions.
 */
export function CursorFollower() {
  const reducedMotion = useReducedMotion();
  const { cursorLabel } = useExperience();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 36, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 420, damping: 36, mass: 0.35 });

  useEffect(() => {
    if (reducedMotion) return;

    const media = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = (event.target as Element | null)?.closest?.(
        "[data-cursor]",
      );
      const label = target?.getAttribute("data-cursor") ?? null;
      experience.setCursorLabel(label);
    };

    const onLeave = () => {
      setVisible(false);
      experience.setCursorLabel(null);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("arven-cursor-on");
    return () => {
      document.documentElement.classList.remove("arven-cursor-on");
    };
  }, [enabled]);

  if (!enabled) return null;

  const active = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[120] mix-blend-difference"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25, ease: EASE }}
    >
      <motion.div
        className={cn(
          "relative -translate-x-1/2 -translate-y-1/2 rounded-full border border-ivory/70",
          active ? "bg-ivory/15" : "bg-transparent",
        )}
        animate={{
          width: active ? 88 : 14,
          height: active ? 88 : 14,
        }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <AnimatePresence>
          {cursorLabel ? (
            <motion.span
              key={cursorLabel}
              className="absolute inset-0 flex items-center justify-center px-2 text-center font-sans text-[0.625rem] uppercase tracking-[0.22em] text-ivory"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              {cursorLabel}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
