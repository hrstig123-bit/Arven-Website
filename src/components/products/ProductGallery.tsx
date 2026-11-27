"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useId, useMemo, useState } from "react";

import {
  imageKindCaption,
  imageKindLabel,
  type CatalogImage,
} from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { experience } from "@/lib/experience-store";
import { EASE } from "@/lib/motion";

type ProductGalleryProps = {
  images: CatalogImage[];
  productName: string;
  /** When a draft swatch is focused, show its linked colour study if present. */
  activeVariantId?: string | null;
};

/**
 * Premium main image + thumbnail strip. Kind badges keep studio renders and
 * colour studies honest — never presented as supplier photography.
 */
export function ProductGallery({
  images,
  productName,
  activeVariantId = null,
}: ProductGalleryProps) {
  const labelId = useId();
  const [thumbIndex, setThumbIndex] = useState(0);
  /** When the user picks a thumb, ignore variant sync until the variant id changes. */
  const [pinnedThumbForVariant, setPinnedThumbForVariant] = useState<
    string | null | undefined
  >(undefined);

  const variantIndex = useMemo(() => {
    if (!activeVariantId) return -1;
    return images.findIndex((image) => image.variantId === activeVariantId);
  }, [activeVariantId, images]);

  const followVariant =
    variantIndex >= 0 && pinnedThumbForVariant !== activeVariantId;

  const index = followVariant
    ? variantIndex
    : Math.min(thumbIndex, Math.max(images.length - 1, 0));

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-end bg-[radial-gradient(90%_80%_at_50%_20%,var(--color-walnut)_0%,var(--color-espresso)_100%)] p-8 ring-1 ring-inset ring-ivory/10 lg:p-10">
        <div>
          <p className="eyebrow text-champagne">Imagery</p>
          <p className="type-body mt-4 max-w-sm text-ivory/65">
            Product imagery is not available yet. We will not show stand-in
            photography as if it were a confirmed supplier product.
          </p>
        </div>
      </div>
    );
  }

  const current = images[index];
  const showThumbs = images.length > 1;

  const openLightbox = (at: number) => {
    experience.openLightbox({
      images,
      index: at,
      productName,
    });
  };

  return (
    <figure aria-labelledby={labelId} className="min-w-0">
      <button
        type="button"
        className="group relative block aspect-[4/3] w-full overflow-hidden bg-navy ring-1 ring-inset ring-ivory/12 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ivory"
        onClick={() => openLightbox(index)}
        aria-label={`Expand ${productName} image: ${imageKindLabel(current.kind)}`}
        data-cursor="Expand"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.photo.src.src + String(index)}
            className="absolute inset-0"
            initial={{ opacity: 0, clipPath: "inset(0 0 8% 0)", scale: 1.03 }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0)", scale: 1 }}
            exit={{ opacity: 0, scale: 0.995 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Image
              src={current.photo.src}
              alt={current.photo.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.03]"
              placeholder="blur"
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/40 via-transparent to-transparent"
        />

        <p className="eyebrow pointer-events-none absolute bottom-4 left-4 bg-graphite/75 px-3 py-2 text-champagne backdrop-blur-sm">
          {imageKindLabel(current.kind)}
        </p>

        <span className="eyebrow pointer-events-none absolute top-4 right-4 bg-graphite/70 px-3 py-2 text-ivory/80 opacity-0 backdrop-blur-sm transition-opacity duration-500 ease-luxe group-hover:opacity-100 group-focus-visible:opacity-100">
          Expand
        </span>
      </button>

      <figcaption
        id={labelId}
        className="type-caption mt-4 text-balance text-ivory/55"
      >
        {imageKindCaption(current.kind)}
        {current.photo.credit ? ` · ${current.photo.credit}` : null}
      </figcaption>

      {showThumbs ? (
        <ul
          className="mt-5 flex gap-2.5 overflow-x-auto pb-1 [-ms-overflow-style:none] scrollbar-none sm:gap-3"
          role="list"
          aria-label={`${productName} images`}
        >
          {images.map((image, imageIndex) => {
            const selected = imageIndex === index;
            return (
              <li
                key={`${image.photo.src.src}-${imageIndex}`}
                className="shrink-0"
              >
                <button
                  type="button"
                  aria-label={`Show image ${imageIndex + 1}: ${imageKindLabel(image.kind)}. ${image.photo.alt}`}
                  aria-pressed={selected}
                  onClick={() => {
                    setThumbIndex(imageIndex);
                    setPinnedThumbForVariant(activeVariantId);
                  }}
                  onDoubleClick={() => openLightbox(imageIndex)}
                  className={cn(
                    "group/thumb relative block aspect-[4/3] w-[4.75rem] overflow-hidden bg-navy ring-1 ring-inset transition duration-500 ease-luxe focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ivory sm:w-[5.75rem] lg:w-24",
                    selected
                      ? "ring-ivory"
                      : "ring-ivory/15 hover:ring-ivory/45",
                  )}
                >
                  <Image
                    src={image.photo.src}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-700 ease-luxe group-hover/thumb:scale-[1.04]"
                    placeholder="blur"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </figure>
  );
}
