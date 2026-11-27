"use client";

import { useSyncExternalStore } from "react";

import {
  getCartTestModeServerSnapshot,
  getCartTestModeSnapshot,
  subscribeCartMode,
} from "@/lib/cart-mode";

/**
 * Cart test mode for UI. Stays false until `CartRoot` marks the client ready,
 * matching SSR and avoiding hydration mismatches.
 */
export function useCartTestMode() {
  return useSyncExternalStore(
    subscribeCartMode,
    getCartTestModeSnapshot,
    getCartTestModeServerSnapshot,
  );
}
