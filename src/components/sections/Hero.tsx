"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { photos } from "@/lib/images";
import { EASE, INTRO_DELAY } from "@/lib/motion";

const LETTERS = ["A", "r", "v", "e", "n"];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });

  // The photograph falls behind as the page scrolls; the copy lifts and fades.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Entrances wait for the intro curtain, unless it is skipped.
  const start = reducedMotion ? 0 : INTRO_DELAY;
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease: EASE, delay: start + delay },
  });

  return (
    <section
      ref={section}
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#15110d] text-ivory"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: reducedMotion ? 0 : imageY }}
      >
        <motion.div
          className="absolute inset-0"
          initial={
            reducedMotion
              ? false
              : { scale: 1.14, clipPath: "inset(8% 12% 18% 12%)" }
          }
          animate={{ scale: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 2.9, ease: EASE, delay: start * 0.55 }}
        >
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-[43%_50%] lg:object-center"
          />
        </motion.div>

        {/* Legibility: soften the wall behind the copy, keep the lamp bright. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,13,10,0.42)_0%,rgba(16,13,10,0.32)_48%,rgba(16,13,10,0.18)_72%,rgba(16,13,10,0.58)_100%)] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(to_left,rgba(16,13,10,0.68)_0%,rgba(16,13,10,0.36)_34%,rgba(16,13,10,0)_68%)] lg:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/4 bg-[linear-gradient(to_top,rgba(16,13,10,0.5),rgba(16,13,10,0))] lg:block" />
      </motion.div>

      <motion.div
        className="container-page flex flex-1 flex-col"
        style={
          reducedMotion ? undefined : { y: copyY, opacity: copyOpacity }
        }
      >
        <div className="mx-auto mt-[25svh] w-full max-w-xl text-center lg:mx-0 lg:ml-auto lg:mt-[21svh] lg:w-[46%] lg:max-w-none lg:text-left">
          <motion.p className="eyebrow text-ivory/70" {...rise(0)}>
            Workspace objects — Collection 01
          </motion.p>

          <h1 className="mt-7">
            <span className="sr-only">ARVEN. </span>
            <span
              aria-hidden
              className="block whitespace-nowrap pl-[0.15em] font-serif text-[clamp(3rem,14.5vw,6.5rem)] font-medium uppercase leading-[1.02] tracking-[0.14em] sm:tracking-[0.18em] lg:pl-0 lg:text-[clamp(4.5rem,7.4vw,9.75rem)] lg:tracking-[0.2em]"
            >
              {LETTERS.map((letter, index) => (
                <span key={letter} className="inline-block overflow-hidden">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.3,
                      ease: EASE,
                      delay: start + 0.1 + index * 0.08,
                    }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </span>
            <motion.span
              className="type-pull mt-4 block font-light italic lg:mt-5 lg:text-[clamp(1.85rem,2.6vw,3rem)]"
              {...rise(0.55)}
            >
              A better space to work.
            </motion.span>
          </h1>

          <motion.p
            className="type-body mx-auto mt-7 max-w-md text-[0.9375rem] text-ivory/75 sm:text-[1.0625rem] lg:mx-0 lg:mt-8"
            {...rise(0.7)}
          >
            Leather, walnut and brass. A first collection of desk objects,
            designed to bring calm and order to the place you think.
          </motion.p>

          <motion.div
            className="mx-auto mt-9 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 lg:mt-10 lg:justify-start"
            {...rise(0.85)}
          >
            <Magnetic>
              <Button
                href="/products"
                variant="solid-ivory"
                className="w-full sm:w-auto"
                data-cursor="Explore"
              >
                Explore the collection
              </Button>
            </Magnetic>
            <Magnetic>
              {/* Frosted, so the outline stays legible over the photograph. */}
              <Button
                href="#studio"
                variant="outline-ivory"
                arrow={false}
                className="w-full bg-black/25 backdrop-blur-sm sm:w-auto"
                data-cursor="Studio"
              >
                View in 3D
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div className="mt-auto pb-8 pt-14" {...rise(1.1)}>
          <a
            href="#intro"
            className="eyebrow inline-flex items-center gap-4"
            data-cursor="Scroll"
          >
            <span
              aria-hidden
              className="scroll-cue__line relative block h-12 w-px overflow-hidden bg-ivory/25"
            />
            Scroll
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
