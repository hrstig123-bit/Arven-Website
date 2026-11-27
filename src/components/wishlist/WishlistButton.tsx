"use client";

import { useEffect } from "react";

import { cn } from "@/lib/cn";
import { wishlist, useWishlistSlugs } from "@/lib/wishlist-store";

type WishlistButtonProps = {
  slug: string;
  className?: string;
  size?: "sm" | "md";
  /** Show “Save” / “Saved” label beside the heart. */
  showLabel?: boolean;
};

export function WishlistButton({
  slug,
  className,
  size = "md",
  showLabel = false,
}: WishlistButtonProps) {
  const slugs = useWishlistSlugs();
  const saved = slugs.includes(slug);

  useEffect(() => {
    wishlist.hydrate();
  }, []);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      data-cursor={saved ? "Saved" : "Save"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        wishlist.toggle(slug);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition duration-500 ease-luxe",
        showLabel
          ? "eyebrow text-ivory/70 hover:text-ivory"
          : cn(
              "rounded-full ring-1 ring-inset backdrop-blur-sm",
              size === "sm" ? "size-10" : "size-11",
              saved
                ? "bg-champagne text-graphite ring-champagne"
                : "bg-espresso/80 text-ivory ring-ivory/40 hover:ring-ivory/70",
            ),
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.35"
        className={cn(
          showLabel ? "size-4" : size === "sm" ? "size-[1.05rem]" : "size-[1.15rem]",
          saved && showLabel && "text-champagne",
        )}
      >
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
      {showLabel ? (saved ? "Saved" : "Save") : null}
    </button>
  );
}
