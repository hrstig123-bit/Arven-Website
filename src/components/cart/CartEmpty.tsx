import Link from "next/link";

import { Button } from "@/components/ui/Button";

type CartEmptyProps = {
  onNavigate?: () => void;
  compact?: boolean;
};

export function CartEmpty({ onNavigate, compact = false }: CartEmptyProps) {
  return (
    <div className={compact ? "py-10" : "py-14 sm:py-16"}>
      <p className="eyebrow text-champagne">Cart</p>
      <h2 className="mt-4 font-serif text-[1.95rem] leading-[1.12] tracking-[-0.015em] text-ivory sm:text-[2.25rem]">
        Your cart is empty.
      </h2>
      <p className="type-body mt-4 max-w-sm text-ivory/60">
        Collection 01 objects are still in preview. Nothing here is available
        for purchase yet — explore the catalog while details are confirmed.
      </p>
      <div className="mt-8">
        <Button href="/products" variant="outline-ivory" onClick={onNavigate}>
          Browse products
        </Button>
      </div>
      <p className="type-caption mt-6 text-ivory/40">
        Or return{" "}
        <Link
          href="/"
          className="link-underline text-ivory/60"
          onClick={onNavigate}
        >
          home
        </Link>
        .
      </p>
    </div>
  );
}
