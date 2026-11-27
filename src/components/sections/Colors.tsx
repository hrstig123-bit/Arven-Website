"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EASE } from "@/lib/motion";
import { colorways, getColorway } from "@/lib/products";
import { useShowcase } from "@/lib/showcase-store";

/**
 * Material study strip for the active studio colourway.
 * Selection lives under the 3D stage — this deepens product context honestly.
 */
export function Colors() {
  const reducedMotion = useReducedMotion();
  const { colorway: activeId } = useShowcase();
  const active = getColorway(activeId);
  const activeIndex = colorways.findIndex((c) => c.id === activeId);

  return (
    <div className="border-t border-ivory/10 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-page relative z-[1] pb-16 lg:pb-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-champagne">Material study</p>
            <h2 className="mt-3 font-serif text-[1.75rem] tracking-[-0.015em] text-ivory sm:text-[2.05rem]">
              {active.edition.title}
              <span className="mt-2 block font-sans text-[0.65rem] uppercase tracking-[0.22em] text-champagne/80">
                Draft concept — not a confirmed product colour
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <p className="type-caption max-w-md text-ivory/55">
              A close look at the leather study synced to the 3D model above.
              These tones are visualisation references for Collection 01 —
              not purchasable SKUs.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href="/products/desk-mat"
                variant="outline-ivory"
                arrow={false}
                data-cursor="View"
              >
                Desk Mat colours
              </Button>
              <Button
                href="/products"
                variant="outline-ivory"
                arrow={false}
                data-cursor="View"
              >
                Collection
              </Button>
            </div>
          </Reveal>
        </div>

        <div
          className="relative mt-8 overflow-hidden ring-1 ring-inset ring-ivory/15 shadow-[0_36px_70px_-48px_rgba(0,0,0,0.7)] sm:mt-10"
          style={{
            background: `radial-gradient(90% 80% at 70% 20%, ${active.swatch}66 0%, var(--color-walnut) 42%, var(--color-espresso) 100%)`,
          }}
        >
          <div className="relative aspect-[16/10] sm:aspect-[21/9]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                className="absolute inset-0"
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 1.03, clipPath: "inset(0 0 10% 0)" }
                }
                animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0)" }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, clipPath: "inset(6% 0 0 0)" }
                }
                transition={{ duration: 0.55, ease: EASE }}
              >
                <Image
                  src={active.edition.photo.src}
                  alt={active.edition.photo.alt}
                  fill
                  sizes="100vw"
                  placeholder="blur"
                  className="object-cover"
                  priority={activeIndex === 0}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6 lg:p-7">
            <div>
              <p className="eyebrow text-champagne">
                0{activeIndex + 1} / 0{colorways.length} · Live on the model
              </p>
              <p className="type-body mt-2 max-w-xl text-[0.9375rem] text-ivory/75">
                {active.edition.note}
              </p>
            </div>
            <p className="type-caption text-ivory/45 sm:text-right">
              Or{" "}
              <Link href="/products" className="link-underline text-ivory/60">
                browse products
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
