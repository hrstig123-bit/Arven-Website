"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";

import {
  imageKindCaption,
  imageKindLabel,
} from "@/lib/catalog";
import { experience, useExperience } from "@/lib/experience-store";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/cn";

export function ImageLightbox() {
  const { lightbox } = useExperience();
  const { open, images, index, productName } = lightbox;
  const current = images[index];

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") experience.closeLightbox();
      if (event.key === "ArrowRight") {
        experience.setLightboxIndex(index + 1);
      }
      if (event.key === "ArrowLeft") {
        experience.setLightboxIndex(index - 1);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, index]);

  return (
    <AnimatePresence>
      {open && current ? (
        <motion.div
          key="lightbox"
          className="fixed inset-0 z-[70] flex flex-col bg-espresso/92 text-ivory backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <header className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
            <div>
              <p className="eyebrow text-champagne">{productName}</p>
              <p className="mt-2 font-serif text-xl text-ivory">
                {imageKindLabel(current.kind)}
              </p>
            </div>
            <button
              type="button"
              className="eyebrow text-ivory/60 transition-colors duration-500 ease-luxe hover:text-ivory"
              onClick={() => experience.closeLightbox()}
            >
              Close
            </button>
          </header>

          <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-4 pb-6 sm:px-8">
            {images.length > 1 ? (
              <button
                type="button"
                aria-label="Previous image"
                className="absolute left-2 z-[1] flex size-11 items-center justify-center text-ivory/70 ring-1 ring-inset ring-ivory/25 transition-colors duration-500 ease-luxe hover:text-ivory hover:ring-ivory/50 sm:left-4"
                onClick={() => experience.setLightboxIndex(index - 1)}
              >
                ‹
              </button>
            ) : null}

            <div className="relative mx-auto aspect-[4/3] w-full max-h-[70svh] overflow-hidden bg-navy ring-1 ring-inset ring-ivory/15">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.photo.src.src + String(index)}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <Image
                    src={current.photo.src}
                    alt={current.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 70vw, 100vw"
                    className="object-contain"
                    placeholder="blur"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {images.length > 1 ? (
              <button
                type="button"
                aria-label="Next image"
                className="absolute right-2 z-[1] flex size-11 items-center justify-center text-ivory/70 ring-1 ring-inset ring-ivory/25 transition-colors duration-500 ease-luxe hover:text-ivory hover:ring-ivory/50 sm:right-4"
                onClick={() => experience.setLightboxIndex(index + 1)}
              >
                ›
              </button>
            ) : null}
          </div>

          <footer className="px-5 pb-8 sm:px-8">
            <p className="type-caption mx-auto max-w-2xl text-center text-ivory/55">
              {imageKindCaption(current.kind)}
              {current.photo.credit ? ` · ${current.photo.credit}` : null}
            </p>
            {images.length > 1 ? (
              <ul
                className="mx-auto mt-5 flex max-w-xl justify-center gap-2 overflow-x-auto pb-1"
                role="list"
              >
                {images.map((image, imageIndex) => {
                  const selected = imageIndex === index;
                  return (
                    <li key={`${image.photo.src.src}-${imageIndex}`}>
                      <button
                        type="button"
                        aria-label={`Show image ${imageIndex + 1}`}
                        aria-pressed={selected}
                        className={cn(
                          "relative block aspect-[4/3] w-14 overflow-hidden ring-1 ring-inset transition duration-500 ease-luxe sm:w-16",
                          selected
                            ? "ring-ivory"
                            : "ring-ivory/20 hover:ring-ivory/45",
                        )}
                        onClick={() => experience.setLightboxIndex(imageIndex)}
                      >
                        <Image
                          src={image.photo.src}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover"
                          placeholder="blur"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </footer>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
