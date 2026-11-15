"use client";

import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/products";
import { showcase } from "@/lib/showcase-store";

type ProductCardProps = {
  product: Product;
  sizes: string;
  className?: string;
  /** Aspect ratio of the photograph. */
  frameClassName: string;
  imageClassName?: string;
};

/**
 * Editorial product card. The whole card is one link: it selects the product
 * in the 3D studio further down the page and scrolls there.
 */
export function ProductCard({
  product,
  sizes,
  className,
  frameClassName,
  imageClassName,
}: ProductCardProps) {
  return (
    <article className={className}>
      <a
        href="#studio"
        className="group block"
        onClick={() => showcase.setProduct(product.id)}
      >
        <div className="relative">
          <ParallaxImage
            photo={product.photo}
            sizes={sizes}
            className={frameClassName}
            imageClassName={cn(
              "transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.04]",
              imageClassName,
            )}
          />
        </div>

        <Reveal className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-graphite/55">
              N° {product.index} — {product.material}
            </p>
            <h3 className="mt-3 font-serif text-[1.85rem] leading-[1.12] tracking-[-0.01em] lg:text-[2.35rem]">
              {product.name}
            </h3>
            <p className="type-body mt-3 max-w-sm text-[0.9375rem] text-graphite/70">
              {product.summary}
            </p>
          </div>
          <span className="eyebrow link-underline mt-1 shrink-0 whitespace-nowrap group-hover:[background-size:100%_1px]">
            View in 3D
          </span>
        </Reveal>
      </a>
    </article>
  );
}
