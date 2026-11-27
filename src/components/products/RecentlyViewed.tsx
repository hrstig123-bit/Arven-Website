"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { getCatalogProduct, imageKindLabel } from "@/lib/catalog";
import {
  recentlyViewed,
  useRecentlyViewedSlugs,
} from "@/lib/recently-viewed";

type RecentlyViewedProps = {
  excludeSlug: string;
};

export function RecentlyViewed({ excludeSlug }: RecentlyViewedProps) {
  const slugs = useRecentlyViewedSlugs();

  useEffect(() => {
    recentlyViewed.hydrate();
  }, []);

  const items = slugs
    .filter((slug) => slug !== excludeSlug)
    .map((slug) => getCatalogProduct(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (items.length === 0) return null;

  return (
    <section className="mt-20 border-t border-ivory/12 pt-14 sm:mt-24 sm:pt-16 lg:mt-28">
      <Reveal>
        <p className="eyebrow text-champagne">Recently viewed</p>
        <h2 className="mt-4 font-serif text-[1.85rem] tracking-[-0.01em] text-ivory sm:text-[2.15rem]">
          Continue exploring.
        </h2>
      </Reveal>

      <ul className="mt-8 grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {items.map((product, index) => {
          const hero = product.images[0];
          return (
            <li key={product.slug}>
              <Reveal delay={index * 0.05}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group block"
                  data-cursor="View"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy ring-1 ring-inset ring-ivory/10">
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
                        <p className="eyebrow absolute bottom-3 left-3 bg-graphite/75 px-2 py-1.5 text-champagne backdrop-blur-sm">
                          {imageKindLabel(hero.kind)}
                        </p>
                      </>
                    ) : (
                      <div className="flex size-full items-end p-5">
                        <p className="eyebrow text-champagne">Forthcoming</p>
                      </div>
                    )}
                  </div>
                  <p className="mt-4 font-serif text-xl text-ivory">
                    {product.name}
                  </p>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
