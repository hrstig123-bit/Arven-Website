"use client";

import Link from "next/link";

import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useCartTestMode } from "@/hooks/useCartTestMode";
import { getCatalogProduct } from "@/lib/catalog";
import { cartItemCount, useCart } from "@/lib/cart-store";

export function CheckoutView() {
  const { lines, hydrated } = useCart();
  const testMode = useCartTestMode();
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
        Loading checkout…
      </p>
    );
  }

  if (resolved.length === 0) {
    return (
      <Reveal className="panel-editorial max-w-xl p-7 sm:p-10">
        <p className="eyebrow text-champagne">Empty cart</p>
        <h2 className="mt-4 font-serif text-[1.85rem] leading-[1.15] tracking-[-0.01em] text-ivory sm:text-[2.15rem]">
          Nothing to prepare yet.
        </h2>
        <p className="type-body mt-4 text-ivory/60">
          Add preview objects to your cart first. Checkout remains closed —
          this page only prepares the future purchase flow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/cart" variant="outline-ivory">
            Return to cart
          </Button>
          <Button href="/products" variant="solid-ivory">
            Browse products
          </Button>
        </div>
      </Reveal>
    );
  }

  const hasNonPurchasable = resolved.some(({ product }) => !product.purchasable);

  return (
    <div>
      <Reveal>
        <p
          className="border border-dashed border-champagne/40 bg-graphite/35 px-4 py-3 type-caption text-champagne sm:px-5"
          role="status"
        >
          ARVEN checkout is currently being prepared. No orders or payments can
          be placed yet.
        </p>
      </Reveal>

      {testMode ? (
        <Reveal delay={0.04}>
          <p className="mt-4 border border-dashed border-ivory/20 bg-graphite/25 px-4 py-3 type-caption text-ivory/55">
            Development cart test mode is active. Items here are for local UI
            testing only and do not enable real purchasing.
          </p>
        </Reveal>
      ) : null}

      {hasNonPurchasable ? (
        <Reveal delay={0.06}>
          <p className="mt-4 type-caption text-ivory/50">
            {count} preview {count === 1 ? "item is" : "items are"} in the cart.
            Non-purchasable objects cannot become real orders from this page.
          </p>
        </Reveal>
      ) : null}

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12 xl:gap-14">
        <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
          <div className="panel-editorial p-6 sm:p-8 lg:p-9">
            <CheckoutForm />
          </div>
        </Reveal>

        <Reveal
          delay={0.12}
          className="min-w-0 lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
        >
          <div className="panel-editorial p-5 sm:p-7">
            <CheckoutSummary />
          </div>
          <p className="type-caption mt-5 text-ivory/40">
            Prefer to edit the selection?{" "}
            <Link href="/cart" className="link-underline text-ivory/60">
              Back to cart
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </div>
  );
}
