"use client";

import Link from "next/link";
import { useEffect } from "react";

import { cn } from "@/lib/cn";
import { wishlist, useWishlistSlugs } from "@/lib/wishlist-store";

type WishlistNavButtonProps = {
  className?: string;
};

export function WishlistNavButton({ className }: WishlistNavButtonProps) {
  const slugs = useWishlistSlugs();
  const count = slugs.length;

  useEffect(() => {
    wishlist.hydrate();
  }, []);

  return (
    <Link
      href="/wishlist"
      aria-label={
        count > 0 ? `Wishlist, ${count} saved` : "Wishlist, empty"
      }
      data-cursor="Wishlist"
      className={cn(
        "relative flex size-11 items-center justify-center text-ivory transition-opacity duration-500 ease-luxe hover:opacity-80",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        className="size-[1.3rem]"
      >
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
      {count > 0 ? (
        <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 font-sans text-[0.625rem] font-medium leading-none tracking-normal text-graphite">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
