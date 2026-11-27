"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { ColorVariantPicker } from "@/components/products/ColorVariantPicker";
import { ProductGallery } from "@/components/products/ProductGallery";
import { RecentlyViewed } from "@/components/products/RecentlyViewed";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { StudioCta } from "@/components/products/StudioCta";
import { AtmosphereShell } from "@/components/ui/AtmosphereShell";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WishlistButton } from "@/components/wishlist/WishlistButton";
import {
  availabilityLabel,
  type CatalogProduct,
} from "@/lib/catalog";
import { photos } from "@/lib/images";
import { recentlyViewed } from "@/lib/recently-viewed";

type ProductDetailProps = {
  product: CatalogProduct;
};

/**
 * Premium editorial product detail — gallery, honest specs, draft-aware colour.
 */
export function ProductDetail({ product }: ProductDetailProps) {
  const [variantId, setVariantId] = useState<string | null>(null);

  useEffect(() => {
    recentlyViewed.hydrate();
    recentlyViewed.track(product.slug);
  }, [product.slug]);

  const priceLabel =
    product.price != null && product.currency
      ? new Intl.NumberFormat("en-GB", {
          style: "currency",
          currency: product.currency,
        }).format(product.price)
      : null;

  const specs: { label: string; value: string }[] = [];
  if (product.material) {
    specs.push({ label: "Material", value: product.material });
  }
  if (product.dimensions) {
    specs.push({ label: "Dimensions", value: product.dimensions });
  }
  if (priceLabel) {
    specs.push({ label: "Price", value: priceLabel });
  }

  return (
    <AtmosphereShell photo={photos.lifeScandiDesk} intensity="soft">
      <div className="container-page pb-24 pt-28 sm:pb-28 sm:pt-32 lg:pb-36 lg:pt-36">
        <Reveal>
          <p className="eyebrow text-champagne">
            <Link href="/products" className="link-underline">
              Products
            </Link>
            <span className="mx-3 text-ivory/25">/</span>
            {product.name}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-16">
          <div className="min-w-0 lg:col-span-7">
            <ProductGallery
              images={product.images}
              productName={product.name}
              activeVariantId={variantId}
            />
          </div>

          <div className="flex min-w-0 flex-col lg:col-span-5 lg:sticky lg:top-28 lg:pt-1">
            <div className="panel-editorial p-6 sm:p-8 lg:p-9">
              <Reveal>
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow text-champagne">
                    {availabilityLabel(product.availability)}
                  </p>
                  <WishlistButton slug={product.slug} showLabel size="sm" />
                </div>
                <h1 className="type-display-sm mt-5 text-balance text-ivory">
                  {product.name}
                </h1>
                <p className="mt-6 max-w-md font-serif text-[1.35rem] leading-[1.35] tracking-[-0.01em] text-ivory/72 sm:text-[1.55rem]">
                  {product.shortDescription}
                </p>
              </Reveal>

              {product.colorVariants.length > 0 ? (
                <Reveal
                  delay={0.08}
                  className="mt-10 border-t border-ivory/12 pt-9"
                >
                  <ColorVariantPicker
                    variants={product.colorVariants}
                    value={variantId}
                    onChange={setVariantId}
                  />
                </Reveal>
              ) : null}

              {specs.length > 0 ? (
                <Reveal
                  delay={0.12}
                  className="mt-10 border-t border-ivory/12 pt-9"
                >
                  <h2 className="eyebrow text-ivory/50">Details</h2>
                  <dl className="mt-6 space-y-5">
                    {specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-[auto_1fr] items-baseline gap-x-8 gap-y-1"
                      >
                        <dt className="eyebrow text-ivory/40">{spec.label}</dt>
                        <dd className="text-right font-serif text-lg leading-snug text-ivory sm:text-xl">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              ) : (
                <Reveal
                  delay={0.12}
                  className="mt-10 border-t border-ivory/12 pt-9"
                >
                  <p className="type-caption max-w-sm text-ivory/50">
                    Confirmed details will appear here. Unverified materials,
                    dimensions and prices remain hidden.
                  </p>
                </Reveal>
              )}

              <Reveal
                delay={0.16}
                className="mt-10 border-t border-ivory/12 pt-9"
              >
                <h2 className="eyebrow text-ivory/50">About</h2>
                <p className="type-body mt-5 max-w-md text-[0.9375rem] leading-relaxed text-ivory/68 sm:text-base">
                  {product.fullDescription}
                </p>
              </Reveal>

              <Reveal
                delay={0.2}
                className="mt-10 border-t border-ivory/12 pt-9"
              >
                <AddToCartButton product={product} variantId={variantId} />
              </Reveal>

              <Reveal
                delay={0.24}
                className="mt-8 flex flex-wrap gap-3 sm:gap-4"
              >
                {product.showcaseId ? (
                  <StudioCta showcaseId={product.showcaseId} />
                ) : null}
                <Button href="/products" variant="outline-ivory">
                  All products
                </Button>
              </Reveal>
            </div>
          </div>
        </div>

        <RelatedProducts product={product} />
        <RecentlyViewed excludeSlug={product.slug} />
      </div>
    </AtmosphereShell>
  );
}
