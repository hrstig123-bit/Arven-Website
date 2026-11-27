"use client";

import Image from "next/image";
import Link from "next/link";

import { imageKindLabel, type CatalogProduct } from "@/lib/catalog";
import type { CartLine } from "@/lib/cart-store";
import { cart } from "@/lib/cart-store";
import { cn } from "@/lib/cn";

type CartLineItemProps = {
  line: CartLine;
  product: CatalogProduct;
  compact?: boolean;
};

export function CartLineItem({
  line,
  product,
  compact = false,
}: CartLineItemProps) {
  const hero = product.images[0];
  const variant =
    line.variantId != null
      ? (product.colorVariants.find((item) => item.id === line.variantId) ??
        null)
      : null;
  const isDraftVariant = variant?.status === "draft";

  return (
    <article
      className={cn(
        "grid grid-cols-[5.5rem_1fr] gap-4 sm:grid-cols-[6.5rem_1fr] sm:gap-5",
        compact ? "py-5" : "py-6",
      )}
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-navy"
        onClick={() => cart.closeDrawer()}
      >
        {hero ? (
          <>
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              fill
              sizes="104px"
              className="object-cover"
              placeholder="blur"
            />
            <span className="eyebrow pointer-events-none absolute bottom-1.5 left-1.5 bg-graphite/75 px-1.5 py-1 text-[0.55rem] tracking-[0.18em] text-champagne backdrop-blur-sm">
              {imageKindLabel(hero.kind)}
            </span>
          </>
        ) : (
          <span className="flex size-full items-end p-2">
            <span className="eyebrow text-champagne">Forthcoming</span>
          </span>
        )}
      </Link>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-champagne">
              {product.purchasable ? "Available" : "Preview"}
            </p>
            <h3 className="mt-1.5 font-serif text-xl leading-tight tracking-[-0.01em] text-ivory sm:text-[1.35rem]">
              <Link
                href={`/products/${product.slug}`}
                className="transition-opacity duration-500 ease-luxe hover:opacity-80"
                onClick={() => cart.closeDrawer()}
              >
                {product.name}
              </Link>
            </h3>
            {variant ? (
              <p className="type-caption mt-2 text-ivory/55">
                {variant.name}
                {isDraftVariant ? (
                  <span className="ml-2 text-champagne">Draft study</span>
                ) : null}
              </p>
            ) : null}
            {!product.purchasable ? (
              <p className="type-caption mt-2 max-w-xs text-ivory/45">
                Not available for purchase.
              </p>
            ) : null}
          </div>

          <button
            type="button"
            className="eyebrow shrink-0 text-ivory/45 transition-colors duration-500 ease-luxe hover:text-ivory"
            onClick={() => cart.remove(line.key)}
          >
            Remove
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <div
            className="qty-stepper inline-flex items-center ring-1 ring-inset ring-ivory/20"
            role="group"
            aria-label={`Quantity for ${product.name}`}
          >
            <button
              type="button"
              className="flex size-9 items-center justify-center text-ivory/70 hover:text-ivory"
              aria-label="Decrease quantity"
              onClick={() => cart.decrement(line.key)}
            >
              −
            </button>
            <span className="min-w-8 text-center font-serif text-lg tabular-nums text-ivory">
              {line.quantity}
            </span>
            <button
              type="button"
              className="flex size-9 items-center justify-center text-ivory/70 hover:text-ivory"
              aria-label="Increase quantity"
              onClick={() => cart.increment(line.key)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
