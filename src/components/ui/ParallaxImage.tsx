"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { cn } from "@/lib/cn";
import type { Photo } from "@/lib/images";
import { EASE } from "@/lib/motion";

type ParallaxImageProps = {
  photo: Photo;
  /** Responsive `sizes` hint; the image always fills its frame. */
  sizes: string;
  /** Classes for the frame. It must define its own size or aspect ratio. */
  className?: string;
  /** Classes for the image itself (object-position, hover scale…). */
  imageClassName?: string;
  /** Parallax travel as a percentage of the image height. 0 disables it. */
  strength?: number;
  /** Unveil the frame with a rising mask when it first scrolls into view. */
  reveal?: boolean;
};

/**
 * Photograph in a fixed frame that drifts slightly slower than the page, with
 * an optional mask reveal. The image is oversized by 12% on each side so the
 * drift never exposes an edge.
 */
export function ParallaxImage({
  photo,
  sizes,
  className,
  imageClassName,
  strength = 7,
  reveal = true,
}: ParallaxImageProps) {
  const frame = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${strength}%`, `${strength}%`],
  );

  return (
    <motion.div
      ref={frame}
      data-reveal
      className={cn("relative overflow-hidden bg-sand", className)}
      initial={reveal ? { clipPath: "inset(100% 0% 0% 0%)" } : false}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.5, ease: EASE }}
    >
      <motion.div
        className="absolute inset-x-0 -inset-y-[12%]"
        style={{ y: reducedMotion || strength === 0 ? 0 : y }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reveal ? { scale: 1.18 } : false}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.9, ease: EASE }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            placeholder="blur"
            className={cn("object-cover", imageClassName)}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
