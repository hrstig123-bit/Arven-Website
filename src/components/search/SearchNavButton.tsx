"use client";

import { experience } from "@/lib/experience-store";
import { cn } from "@/lib/cn";

type SearchNavButtonProps = {
  className?: string;
};

export function SearchNavButton({ className }: SearchNavButtonProps) {
  return (
    <button
      type="button"
      aria-label="Search products"
      data-cursor="Search"
      onClick={() => experience.openSearch()}
      className={cn(
        "flex size-11 items-center justify-center text-ivory transition-opacity duration-500 ease-luxe hover:opacity-80",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        className="size-[1.25rem]"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16.5 16.5 20 20" />
      </svg>
    </button>
  );
}
