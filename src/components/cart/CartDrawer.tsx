"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

import { CartSummary } from "@/components/cart/CartSummary";
import { cart, cartItemCount, useCart } from "@/lib/cart-store";
import { EASE } from "@/lib/motion";

export function CartDrawer() {
  const { drawerOpen, lines } = useCart();
  const count = cartItemCount(lines);

  useEffect(() => {
    if (!drawerOpen) return;

    const root = document.documentElement;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") cart.closeDrawer();
    };

    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <AnimatePresence>
      {drawerOpen ? (
        <div className="fixed inset-0 z-[60]" key="cart-drawer">
          <motion.button
            type="button"
            aria-label="Close cart"
            className="absolute inset-0 bg-graphite/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={() => cart.closeDrawer()}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-ivory/12 bg-[linear-gradient(180deg,var(--color-walnut)_0%,var(--color-espresso)_42%,#231e1a_100%)] text-ivory shadow-[-28px_0_70px_rgba(0,0,0,0.45)] sm:max-w-lg"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <header className="flex items-center justify-between gap-4 border-b border-ivory/12 px-5 py-6 sm:px-7">
              <div>
                <p className="eyebrow text-champagne">Cart</p>
                <p className="mt-2 font-serif text-[1.65rem] leading-none tracking-[-0.01em] text-ivory">
                  {count > 0
                    ? `${count} ${count === 1 ? "item" : "items"}`
                    : "Empty"}
                </p>
              </div>
              <button
                type="button"
                className="eyebrow text-ivory/55 transition-colors duration-500 ease-luxe hover:text-ivory"
                onClick={() => cart.closeDrawer()}
              >
                Close
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-2 sm:px-7">
              <CartSummary
                variant="drawer"
                onBrowseProducts={() => cart.closeDrawer()}
              />
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
