"use client";

import { useCartTestMode } from "@/hooks/useCartTestMode";

/** Dev-only banner for the /cart page — avoids SSR/client flag mismatch. */
export function CartPageNotice() {
  const testMode = useCartTestMode();
  if (!testMode) return null;

  return (
    <p className="mt-5 border border-dashed border-champagne/35 bg-graphite/40 px-4 py-3 type-caption text-champagne">
      Development cart test mode is on — items can be added for local UI testing
      only.
    </p>
  );
}
