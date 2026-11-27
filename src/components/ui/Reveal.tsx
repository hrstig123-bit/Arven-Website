"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Distance travelled while fading in, in pixels. */
  y?: number;
};

/** Fades and lifts its children into place the first time they scroll in. */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

/**
 * Editorial headline reveal: every word rises out of its own mask in sequence.
 * The words stay real text separated by real spaces, so the sentence reads
 * normally to assistive technology.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
}: SplitTextProps) {
  const reducedMotion = useReducedMotion();
  const words = text.split(" ");

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
            <motion.span
              data-reveal
              className="inline-block"
              variants={{
                hidden: { y: "112%" },
                shown: { y: "0%", transition: { duration: 1.1, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 && " "}
        </span>
      ))}
    </motion.span>
  );
}

/** A hairline that draws itself from left to right when scrolled into view. */
export function RevealRule({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <span
        aria-hidden
        className={cn("block h-px bg-current", className)}
      />
    );
  }

  return (
    <motion.span
      aria-hidden
      data-reveal
      className={cn("block h-px origin-left bg-current", className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1.4, ease: EASE }}
    />
  );
}

type ClipRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Opening direction of the mask. */
  from?: "left" | "bottom" | "inset";
};

/** Clip-path image/frame reveal — distinct from the soft lift used elsewhere. */
export function ClipReveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: ClipRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const hidden =
    from === "left"
      ? "inset(0 100% 0 0)"
      : from === "inset"
        ? "inset(12% 12% 12% 12%)"
        : "inset(100% 0 0 0)";

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ clipPath: hidden, opacity: 0.65 }}
      whileInView={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
      viewport={viewport}
      transition={{ duration: 1.35, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
