"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";

import { Button } from "@/components/ui/Button";
import {
  availabilityLabel,
  getCatalogProduct,
  imageKindLabel,
} from "@/lib/catalog";
import { experience, useExperience } from "@/lib/experience-store";
import { EASE } from "@/lib/motion";

export function ProductQuickView() {
  const { quickView } = useExperience();
  const product = quickView.slug
    ? getCatalogProduct(quickView.slug)
    : undefined;
  const hero = product?.images[0];

  useEffect(() => {
    if (!quickView.open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") experience.closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [quickView.open]);

  return (
    <AnimatePresence>
      {quickView.open && product ? (
        <div className="fixed inset-0 z-[65]" key="quick-view">
          <motion.button
            type="button"
            aria-label="Close quick view"
            className="absolute inset-0 bg-espresso/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => experience.closeQuickView()}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
            className="absolute inset-x-4 top-[8%] mx-auto max-h-[84svh] max-w-4xl overflow-y-auto border border-ivory/12 bg-[linear-gradient(165deg,var(--color-walnut)_0%,var(--color-espresso)_100%)] text-ivory shadow-[0_40px_80px_-40px_rgba(0,0,0,0.65)] sm:inset-x-8"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.99 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[4/3] bg-navy md:aspect-auto md:min-h-[22rem]">
                {hero ? (
                  <>
                    <Image
                      src={hero.photo.src}
                      alt={hero.photo.alt}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover"
                      placeholder="blur"
                    />
                    <p className="eyebrow absolute bottom-3 left-3 bg-graphite/75 px-2.5 py-1.5 text-champagne backdrop-blur-sm">
                      {imageKindLabel(hero.kind)}
                    </p>
                  </>
                ) : (
                  <div className="flex size-full items-end p-6">
                    <p className="eyebrow text-champagne">Imagery forthcoming</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow text-champagne">
                    {availabilityLabel(product.availability)}
                  </p>
                  <button
                    type="button"
                    className="eyebrow text-ivory/50 transition-colors duration-500 ease-luxe hover:text-ivory"
                    onClick={() => experience.closeQuickView()}
                  >
                    Close
                  </button>
                </div>
                <h2 className="mt-4 font-serif text-[2rem] leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[2.35rem]">
                  {product.name}
                </h2>
                {product.material ? (
                  <p className="type-caption mt-3 text-ivory/55">
                    {product.material}
                  </p>
                ) : null}
                <p className="mt-5 font-serif text-lg leading-snug text-ivory/70 sm:text-xl">
                  {product.shortDescription}
                </p>
                <p className="type-caption mt-5 text-ivory/45">
                  Preview only — not available for purchase. Draft details stay
                  hidden until confirmed.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    href={`/products/${product.slug}`}
                    variant="solid-ivory"
                    onClick={() => experience.closeQuickView()}
                  >
                    View product
                  </Button>
                  <Button
                    href="/products"
                    variant="outline-ivory"
                    onClick={() => experience.closeQuickView()}
                  >
                    Collection
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
