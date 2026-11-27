"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  availabilityLabel,
  getCatalogProduct,
  imageKindLabel,
} from "@/lib/catalog";
import { wishlist, useWishlistSlugs } from "@/lib/wishlist-store";

export function WishlistView() {
  const slugs = useWishlistSlugs();

  useEffect(() => {
    wishlist.hydrate();
  }, []);

  const items = slugs
    .map((slug) => getCatalogProduct(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (items.length === 0) {
    return (
      <Reveal className="panel-editorial max-w-xl p-7 sm:p-10">
        <p className="eyebrow text-champagne">Empty</p>
        <h2 className="mt-4 font-serif text-[1.85rem] tracking-[-0.01em] text-ivory sm:text-[2.15rem]">
          Nothing saved yet.
        </h2>
        <p className="type-body mt-4 text-ivory/60">
          Use the heart on a product card or detail page to keep studies close.
          Your list stays on this device only.
        </p>
        <div className="mt-8">
          <Button href="/products" variant="outline-ivory">
            Browse products
          </Button>
        </div>
      </Reveal>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="eyebrow text-champagne">
          {items.length} {items.length === 1 ? "item saved" : "items saved"}
        </p>
        <button
          type="button"
          className="eyebrow text-ivory/45 transition-colors duration-500 ease-luxe hover:text-ivory"
          onClick={() => wishlist.clear()}
        >
          Clear wishlist
        </button>
      </div>

      <ul className="mt-8 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {items.map((product, index) => {
          const hero = product.images[0];
          return (
            <li key={product.slug}>
              <Reveal delay={Math.min(index, 3) * 0.05}>
                <article className="group flex h-full flex-col">
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative block aspect-[4/3] overflow-hidden bg-navy ring-1 ring-inset ring-ivory/12"
                    data-cursor="View"
                  >
                    {hero ? (
                      <>
                        <Image
                          src={hero.photo.src}
                          alt={hero.photo.alt}
                          fill
                          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                          className="object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.04]"
                          placeholder="blur"
                        />
                        <p className="eyebrow absolute bottom-3 left-3 bg-espresso/80 px-2 py-1.5 text-champagne backdrop-blur-sm">
                          {imageKindLabel(hero.kind)}
                        </p>
                      </>
                    ) : (
                      <div className="flex size-full items-end p-5">
                        <p className="eyebrow text-champagne">Forthcoming</p>
                      </div>
                    )}
                  </Link>
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="eyebrow text-champagne">
                        {availabilityLabel(product.availability)}
                      </p>
                      <h2 className="mt-2 font-serif text-xl text-ivory sm:text-2xl">
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="eyebrow shrink-0 text-ivory/45 transition-colors duration-500 ease-luxe hover:text-ivory"
                      onClick={() => wishlist.remove(product.slug)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
