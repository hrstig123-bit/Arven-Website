"use client";

import { useSyncExternalStore } from "react";

import { getCatalogProduct, type CatalogProduct } from "@/lib/catalog";

const STORAGE_KEY = "arven.wishlist.v1";

let slugs: string[] = [];
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === "string")
      .filter((slug) => Boolean(getCatalogProduct(slug)));
  } catch {
    return [];
  }
}

function persist(next: string[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota / private mode failures.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return slugs;
}

function getServerSnapshot(): string[] {
  return [];
}

export const wishlist = {
  hydrate() {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    slugs = readStorage();
    emit();
  },

  has(slug: string) {
    return slugs.includes(slug);
  },

  toggle(slug: string) {
    this.hydrate();
    if (!getCatalogProduct(slug)) return;
    const next = slugs.includes(slug)
      ? slugs.filter((item) => item !== slug)
      : [slug, ...slugs];
    slugs = next;
    persist(next);
    emit();
  },

  remove(slug: string) {
    this.hydrate();
    if (!slugs.includes(slug)) return;
    slugs = slugs.filter((item) => item !== slug);
    persist(slugs);
    emit();
  },

  clear() {
    this.hydrate();
    if (slugs.length === 0) return;
    slugs = [];
    persist(slugs);
    emit();
  },

  list(): CatalogProduct[] {
    return slugs
      .map((slug) => getCatalogProduct(slug))
      .filter((product): product is CatalogProduct => Boolean(product));
  },

  count() {
    return slugs.length;
  },
};

export function useWishlistSlugs() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
