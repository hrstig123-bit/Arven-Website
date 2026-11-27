"use client";

import Image from "next/image";
import Link from "next/link";

import {
  getCatalogProduct,
  imageKindLabel,
  type CatalogProduct,
} from "@/lib/catalog";
import { cartItemCount, useCart, type CartLine } from "@/lib/cart-store";

function SummaryLine({
  line,
  product,
}: {
  line: CartLine;
  product: CatalogProduct;
}) {
  const hero = product.images[0];
  const variant =
    line.variantId != null
      ? (product.colorVariants.find((item) => item.id === line.variantId) ??
        null)
      : null;
  const isDraftVariant = variant?.status === "draft";

  return (
    <article className="grid grid-cols-[4.75rem_1fr] gap-4 py-4 sm:grid-cols-[5.5rem_1fr] sm:gap-5">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy">
        {hero ? (
          <>
            <Image
              src={hero.photo.src}
              alt={hero.photo.alt}
              fill
              sizes="88px"
              className="object-cover"
              placeholder="blur"
            />
            <span className="eyebrow pointer-events-none absolute bottom-1 left-1 bg-graphite/75 px-1.5 py-0.5 text-[0.5rem] tracking-[0.16em] text-champagne backdrop-blur-sm">
              {imageKindLabel(hero.kind)}
            </span>
          </>
        ) : (
          <span className="flex size-full items-end p-2">
            <span className="eyebrow text-champagne">Forthcoming</span>
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="eyebrow text-champagne">
          {product.purchasable ? "Available" : "Preview"}
        </p>
        <h3 className="mt-1 font-serif text-lg leading-tight text-ivory sm:text-xl">
          <Link
            href={`/products/${product.slug}`}
            className="transition-opacity duration-500 ease-luxe hover:opacity-80"
          >
            {product.name}
          </Link>
        </h3>
        {variant ? (
          <p className="type-caption mt-1.5 text-ivory/55">
            {variant.name}
            {isDraftVariant ? (
              <span className="ml-2 text-champagne">Draft study</span>
            ) : null}
          </p>
        ) : null}
        <p className="type-caption mt-2 text-ivory/50">Qty {line.quantity}</p>
      </div>
    </article>
  );
}

export function CheckoutSummary() {
  const { lines, hydrated } = useCart();
  const count = cartItemCount(lines);

  const resolved = lines
    .map((line) => {
      const product = getCatalogProduct(line.slug);
      return product ? { line, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (!hydrated) {
    return (
      <p className="type-caption text-ivory/45" aria-live="polite">
        Loading summary…
      </p>
    );
  }

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 border-b border-ivory/12 pb-4">
        <h2 className="eyebrow text-champagne">Order summary</h2>
        <p className="type-caption text-ivory/50">
          {count} {count === 1 ? "item" : "items"}
        </p>
      </div>

      <ul className="divide-y divide-ivory/10" role="list">
        {resolved.map(({ line, product }) => (
          <li key={line.key}>
            <SummaryLine line={line} product={product} />
          </li>
        ))}
      </ul>

      <div className="mt-5 space-y-3 border-t border-ivory/12 pt-5">
        <p className="type-caption text-ivory/50">
          Final pricing will be announced before checkout opens. No subtotal,
          shipping, tax or discount figures are shown while amounts are
          unconfirmed.
        </p>
        <p className="type-caption text-ivory/40">
          Need to adjust quantities?{" "}
          <Link href="/cart" className="link-underline text-ivory/65">
            Return to cart
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
