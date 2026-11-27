"use client";

import Image from "next/image";
import Link from "next/link";

import { WishlistButton } from "@/components/wishlist/WishlistButton";
import {
  availabilityLabel,
  imageKindLabel,
  type CatalogProduct,
} from "@/lib/catalog";
import { cn } from "@/lib/cn";
import { experience } from "@/lib/experience-store";

type CatalogCardProps = {
  product: CatalogProduct;
  className?: string;
};

/**
 * Editorial collection card — one PDP path, wishlist, and quick-view.
 */
export function CatalogCard({ product, className }: CatalogCardProps) {
  const hero = product.images[0];

  return (
    <article className={cn("flex h-full flex-col", className)}>
      <div className="group relative flex h-full flex-col">
        <div className="relative">
          <Link
            href={`/products/${product.slug}`}
            className="block"
            data-cursor="View"
          >
            <div className="lift-luxe relative aspect-[4/3] overflow-hidden bg-[radial-gradient(80%_70%_at_50%_20%,var(--color-walnut)_0%,var(--color-espresso)_100%)] ring-1 ring-inset ring-ivory/15 shadow-[0_28px_60px_-40px_rgba(0,0,0,0.65)]">
              {hero ? (
                <>
                  <Image
                    src={hero.photo.src}
                    alt={hero.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.045]"
                    placeholder="blur"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-85 transition-opacity duration-700 ease-luxe group-hover:opacity-95"
                  />
                  <p className="eyebrow pointer-events-none absolute bottom-3 left-3 bg-espresso/80 px-2.5 py-1.5 text-champagne backdrop-blur-sm sm:bottom-4 sm:left-4">
                    {imageKindLabel(hero.kind)}
                  </p>
                </>
              ) : (
                <div className="flex size-full items-end p-6 sm:p-7">
                  <div>
                    <p className="eyebrow text-champagne">Forthcoming</p>
                    <p className="type-caption mt-3 text-ivory/55">
                      Imagery not available
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Link>

          <WishlistButton
            slug={product.slug}
            size="sm"
            className="absolute top-3 right-3 z-[1]"
          />
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-6 flex min-h-[11.5rem] flex-1 flex-col border border-ivory/10 bg-espresso/35 p-5 backdrop-blur-[2px] sm:mt-7 sm:min-h-[12rem] sm:p-6"
          data-cursor="View"
        >
          <p className="eyebrow text-champagne">
            {availabilityLabel(product.availability)}
          </p>
          {product.material ? (
            <p className="type-caption mt-2 text-ivory/55">{product.material}</p>
          ) : null}
          <h2
            className={cn(
              "font-serif text-[1.85rem] leading-[1.08] tracking-[-0.015em] text-ivory transition-colors duration-500 ease-luxe group-hover:text-cream sm:text-[2.05rem] lg:text-[2.25rem]",
              product.material ? "mt-3" : "mt-4",
            )}
          >
            {product.name}
          </h2>
          <p className="type-body mt-3 line-clamp-3 max-w-md flex-1 text-[0.9375rem] text-ivory/65">
            {product.shortDescription}
          </p>
          <span className="eyebrow link-underline mt-7 inline-block self-start text-ivory transition-[background-size] duration-500 ease-luxe group-hover:[background-size:100%_1px]">
            View product
          </span>
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button
            type="button"
            className="eyebrow text-ivory/45 transition-colors duration-500 ease-luxe hover:text-ivory"
            onClick={() => experience.openQuickView(product.slug)}
            data-cursor="Preview"
          >
            Quick view
          </button>
          <WishlistButton slug={product.slug} showLabel size="sm" />
        </div>
      </div>
    </article>
  );
}
