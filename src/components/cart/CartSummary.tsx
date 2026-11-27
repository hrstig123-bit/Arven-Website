"use client";

import { CartEmpty } from "@/components/cart/CartEmpty";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { Button } from "@/components/ui/Button";
import { useCartTestMode } from "@/hooks/useCartTestMode";
import { getCatalogProduct } from "@/lib/catalog";
import { cart, cartItemCount, useCart } from "@/lib/cart-store";

type CartSummaryProps = {
  /** Drawer layout vs full page. */
  variant?: "drawer" | "page";
  onBrowseProducts?: () => void;
};

export function CartSummary({
  variant = "page",
  onBrowseProducts,
}: CartSummaryProps) {
  const { lines, hydrated } = useCart();
  const count = cartItemCount(lines);
  const testMode = useCartTestMode();
  const isDrawer = variant === "drawer";

  const resolved = lines
    .map((line) => {
      const product = getCatalogProduct(line.slug);
      return product ? { line, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (!hydrated) {
    return (
      <p className="type-caption py-10 text-ivory/45" aria-live="polite">
        Loading cart…
      </p>
    );
  }

  if (resolved.length === 0) {
    return (
      <CartEmpty
        compact={isDrawer}
        onNavigate={onBrowseProducts ?? (isDrawer ? () => cart.closeDrawer() : undefined)}
      />
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ivory/12 pb-5">
        <div>
          <p className="eyebrow text-champagne">
            {count} {count === 1 ? "item" : "items"}
          </p>
          <p className="type-caption mt-2 max-w-sm text-ivory/50">
            Preview cart only — checkout and payments are not available.
          </p>
        </div>
        <button
          type="button"
          className="eyebrow text-ivory/45 transition-colors duration-500 ease-luxe hover:text-ivory"
          onClick={() => cart.clear()}
        >
          Clear cart
        </button>
      </div>

      {testMode ? (
        <p className="mt-5 border border-dashed border-champagne/35 bg-graphite/40 px-4 py-3 type-caption text-champagne">
          Development cart test mode — local testing only. Not real orders.
        </p>
      ) : null}

      <ul className="divide-y divide-ivory/10" role="list">
        {resolved.map(({ line, product }) => (
          <li key={line.key}>
            <CartLineItem line={line} product={product} compact={isDrawer} />
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-4 border-t border-ivory/12 pt-6">
        <p className="type-caption text-ivory/50">
          Prices, shipping and totals stay hidden until confirmed. No subtotal
          is shown while product pricing is unknown.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button
            href="/checkout"
            variant="solid-ivory"
            onClick={() => cart.closeDrawer()}
          >
            Prepare checkout
          </Button>
          {isDrawer ? (
            <Button
              href="/cart"
              variant="outline-ivory"
              onClick={() => cart.closeDrawer()}
            >
              View cart
            </Button>
          ) : (
            <Button href="/products" variant="outline-ivory">
              Continue browsing
            </Button>
          )}
        </div>
        <p className="type-caption text-ivory/40">
          Checkout preparation only — orders and payments stay disabled.
        </p>
      </div>
    </div>
  );
}
