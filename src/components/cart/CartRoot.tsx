"use client";

import { useEffect } from "react";

import { CartDrawer } from "@/components/cart/CartDrawer";
import { markCartModeClientReady } from "@/lib/cart-mode";
import { cart } from "@/lib/cart-store";

/** Hydrates cart persistence and mounts the shared drawer once. */
export function CartRoot() {
  useEffect(() => {
    markCartModeClientReady();
    cart.hydrate();
  }, []);

  return <CartDrawer />;
}
