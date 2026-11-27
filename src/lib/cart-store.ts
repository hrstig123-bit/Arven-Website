"use client";

import { useSyncExternalStore } from "react";

import {
  getCatalogProduct,
  type CatalogColorVariant,
  type CatalogProduct,
} from "@/lib/catalog";
import { isCartTestMode } from "@/lib/cart-mode";

const STORAGE_KEY = "arven.cart.v1";

export type CartLine = {
  /** Stable line key: slug + optional variant. */
  key: string;
  slug: string;
  quantity: number;
  /** Colour study / variant id when selected; never invents SKUs. */
  variantId: string | null;
};

type CartState = {
  lines: CartLine[];
  drawerOpen: boolean;
  /** True after localStorage has been read on the client. */
  hydrated: boolean;
};

const emptyState: CartState = {
  lines: [],
  drawerOpen: false,
  hydrated: false,
};

let state: CartState = emptyState;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function setState(next: CartState) {
  state = next;
  emit();
}

function persist(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines }));
  } catch {
    // Private mode / quota — cart still works in-memory for the session.
  }
}

function lineKey(slug: string, variantId: string | null) {
  return `${slug}::${variantId ?? ""}`;
}

function sanitizeLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];

  const next: CartLine[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    const slug = typeof record.slug === "string" ? record.slug : null;
    if (!slug) continue;

    const product = getCatalogProduct(slug);
    if (!product) continue;

    // Production must never keep test-only lines for non-purchasable products.
    if (!product.purchasable && !isCartTestMode()) continue;

    const quantityRaw =
      typeof record.quantity === "number" ? record.quantity : 1;
    const quantity = Math.min(99, Math.max(1, Math.floor(quantityRaw)));

    let variantId: string | null =
      typeof record.variantId === "string" ? record.variantId : null;

    if (variantId) {
      const variant = product.colorVariants.find((item) => item.id === variantId);
      if (!variant) {
        variantId = null;
      } else if (variant.status !== "confirmed" && !isCartTestMode()) {
        // Draft colour studies are never treated as purchasable SKUs.
        variantId = null;
      }
    }

    next.push({
      key: lineKey(slug, variantId),
      slug,
      quantity,
      variantId,
    });
  }

  return mergeLines(next);
}

function mergeLines(lines: CartLine[]): CartLine[] {
  const map = new Map<string, CartLine>();
  for (const line of lines) {
    const existing = map.get(line.key);
    if (existing) {
      map.set(line.key, {
        ...existing,
        quantity: Math.min(99, existing.quantity + line.quantity),
      });
    } else {
      map.set(line.key, line);
    }
  }
  return Array.from(map.values());
}

function readStorage(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { lines?: unknown };
    return sanitizeLines(parsed.lines);
  } catch {
    return [];
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return state;
}

function getServerSnapshot(): CartState {
  return emptyState;
}

/** Whether a catalog product may be added to the cart right now. */
export function canAddToCart(product: CatalogProduct): boolean {
  if (product.purchasable) return true;
  return isCartTestMode();
}

export function resolveCartVariant(
  product: CatalogProduct,
  variantId: string | null,
): { variantId: string | null; variant: CatalogColorVariant | null } {
  if (!variantId) return { variantId: null, variant: null };
  const variant =
    product.colorVariants.find((item) => item.id === variantId) ?? null;
  if (!variant) return { variantId: null, variant: null };

  if (variant.status === "confirmed") {
    return { variantId: variant.id, variant };
  }

  // Draft studies only attach in cart test mode — never as confirmed SKUs.
  if (isCartTestMode()) {
    return { variantId: variant.id, variant };
  }

  return { variantId: null, variant: null };
}

export function cartItemCount(lines: CartLine[] = state.lines): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export const cart = {
  hydrate() {
    if (state.hydrated || typeof window === "undefined") return;
    const lines = readStorage();
    setState({ ...state, lines, hydrated: true });
    // Drop persisted test lines when test mode is off (e.g. production).
    if (!isCartTestMode()) persist(lines);
  },

  openDrawer() {
    setState({ ...state, drawerOpen: true });
  },

  closeDrawer() {
    setState({ ...state, drawerOpen: false });
  },

  toggleDrawer() {
    setState({ ...state, drawerOpen: !state.drawerOpen });
  },

  add(slug: string, quantity = 1, variantId: string | null = null) {
    const product = getCatalogProduct(slug);
    if (!product || !canAddToCart(product)) return false;

    const resolved = resolveCartVariant(product, variantId);
    const key = lineKey(slug, resolved.variantId);
    const amount = Math.min(99, Math.max(1, Math.floor(quantity)));

    const existing = state.lines.find((line) => line.key === key);
    const lines = existing
      ? state.lines.map((line) =>
          line.key === key
            ? {
                ...line,
                quantity: Math.min(99, line.quantity + amount),
              }
            : line,
        )
      : [
          ...state.lines,
          {
            key,
            slug,
            quantity: amount,
            variantId: resolved.variantId,
          },
        ];

    setState({ ...state, lines, drawerOpen: true });
    persist(lines);
    return true;
  },

  setQuantity(key: string, quantity: number) {
    const nextQty = Math.floor(quantity);
    const lines =
      nextQty <= 0
        ? state.lines.filter((line) => line.key !== key)
        : state.lines.map((line) =>
            line.key === key
              ? { ...line, quantity: Math.min(99, nextQty) }
              : line,
          );
    setState({ ...state, lines });
    persist(lines);
  },

  increment(key: string) {
    const line = state.lines.find((item) => item.key === key);
    if (!line) return;
    cart.setQuantity(key, line.quantity + 1);
  },

  decrement(key: string) {
    const line = state.lines.find((item) => item.key === key);
    if (!line) return;
    cart.setQuantity(key, line.quantity - 1);
  },

  remove(key: string) {
    const lines = state.lines.filter((line) => line.key !== key);
    setState({ ...state, lines });
    persist(lines);
  },

  clear() {
    setState({ ...state, lines: [] });
    persist([]);
  },
};

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
