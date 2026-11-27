"use client";

import { Button } from "@/components/ui/Button";
import { useCartTestMode } from "@/hooks/useCartTestMode";
import type { CatalogProduct } from "@/lib/catalog";
import { cart } from "@/lib/cart-store";

type AddToCartButtonProps = {
  product: CatalogProduct;
  variantId?: string | null;
};

/**
 * Adds to the local cart when allowed. Real purchasing stays disabled —
 * purchasable products still cannot check out, and non-purchasable products
 * only appear via development cart test mode.
 */
export function AddToCartButton({
  product,
  variantId = null,
}: AddToCartButtonProps) {
  const testMode = useCartTestMode();
  const allowed = product.purchasable || testMode;

  if (!allowed) {
    return (
      <div className="max-w-md space-y-3">
        <p
          className="eyebrow border border-ivory/20 bg-graphite/40 px-6 py-4 text-ivory/70"
          role="status"
        >
          Not available for purchase
        </p>
        <p className="type-caption text-ivory/50">
          This object is a preview. Supplier details, final variants and pricing
          are not confirmed — real orders are disabled.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md space-y-3">
      <Button
        type="button"
        variant="solid-ivory"
        onClick={() => cart.add(product.slug, 1, variantId)}
      >
        {product.purchasable ? "Add to cart" : "Add to test cart"}
      </Button>
      {testMode && !product.purchasable ? (
        <p className="type-caption text-champagne">
          Development cart test mode — local testing only. Not a real order.
        </p>
      ) : (
        <p className="type-caption text-ivory/50">
          Checkout is not available yet. The cart is a frontend foundation
          only.
        </p>
      )}
    </div>
  );
}
