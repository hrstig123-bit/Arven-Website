"use client";

import Link from "next/link";

import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import {
  availabilityLabel,
  type CatalogProduct,
} from "@/lib/catalog";
import { cn } from "@/lib/cn";

type ProductCardProps = {
  product: CatalogProduct;
  sizes: string;
  className?: string;
  /** Aspect ratio of the photograph. */
  frameClassName: string;
  imageClassName?: string;
};

/**
 * Editorial product card. Links to the catalog product page.
 * Studio stills are labelled honestly; missing imagery stays empty.
 */
export function ProductCard({
  product,
  sizes,
  className,
  frameClassName,
  imageClassName,
}: ProductCardProps) {
  const hero = product.images[0];
  const eyebrow = product.material
    ? product.material
    : availabilityLabel(product.availability);

  return (
    <article className={className}>
      <Link
        href={`/products/${product.slug}`}
        className="group block"
        data-cursor="View"
      >
        <div className="relative">
          {hero ? (
            <ParallaxImage
              photo={hero.photo}
              sizes={sizes}
              className={frameClassName}
              imageClassName={cn(
                "transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.04]",
                imageClassName,
              )}
            />
          ) : (
            <div
              className={cn(
                "flex items-end bg-sand-warm/70 p-6 lg:p-8",
                frameClassName,
              )}
            >
              <p className="type-caption text-graphite/55">Imagery forthcoming</p>
            </div>
          )}
        </div>

        <Reveal className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-graphite/55">{eyebrow}</p>
            <h3 className="mt-3 font-serif text-[1.85rem] leading-[1.12] tracking-[-0.01em] lg:text-[2.35rem]">
              {product.name}
            </h3>
            <p className="type-body mt-3 max-w-sm text-[0.9375rem] text-graphite/70">
              {product.shortDescription}
            </p>
          </div>
          <span className="eyebrow link-underline mt-1 shrink-0 whitespace-nowrap group-hover:[background-size:100%_1px]">
            View product
          </span>
        </Reveal>
      </Link>
    </article>
  );
}
