"use client";

import { AnimatePresence, motion } from "motion/react";

import { cart, cartItemCount, useCart } from "@/lib/cart-store";
import { cn } from "@/lib/cn";
import { EASE } from "@/lib/motion";

type CartNavButtonProps = {
  className?: string;
};

export function CartNavButton({ className }: CartNavButtonProps) {
  const { lines, hydrated } = useCart();
  const count = hydrated ? cartItemCount(lines) : 0;

  return (
    <button
      type="button"
      className={cn(
        "group relative flex size-11 items-center justify-center text-ivory transition-opacity duration-500 ease-luxe hover:opacity-80",
        className,
      )}
      aria-label={count > 0 ? `Open cart, ${count} items` : "Open cart"}
      onClick={() => cart.openDrawer()}
      data-cursor="Cart"
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        className="size-[1.35rem] transition-transform duration-500 ease-luxe group-hover:-translate-y-px"
      >
        <path d="M4.5 7.5h15l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.2a1.5 1.5 0 0 1-1.5-1.3L4.5 7.5Z" />
        <path d="M8.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5" />
      </svg>
      <AnimatePresence>
        {count > 0 ? (
          <motion.span
            key={count}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne px-1 font-sans text-[0.625rem] font-medium leading-none tracking-normal text-graphite"
          >
            {count > 99 ? "99+" : count}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
