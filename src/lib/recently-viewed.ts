"use client";

import { useSyncExternalStore } from "react";

import { getCatalogProduct, type CatalogProduct } from "@/lib/catalog";

const STORAGE_KEY = "arven.recently-viewed.v1";
const MAX_ITEMS = 4;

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
      .filter((slug) => Boolean(getCatalogProduct(slug)))
      .slice(0, MAX_ITEMS);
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

export const recentlyViewed = {
  hydrate() {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    slugs = readStorage();
    emit();
  },

  /** Record a product visit. Moves the slug to the front. */
  track(slug: string) {
    if (!getCatalogProduct(slug)) return;
    const next = [slug, ...slugs.filter((item) => item !== slug)].slice(
      0,
      MAX_ITEMS,
    );
    slugs = next;
    persist(next);
    emit();
  },

  list(excludeSlug?: string): CatalogProduct[] {
    return slugs
      .filter((slug) => slug !== excludeSlug)
      .map((slug) => getCatalogProduct(slug))
      .filter((product): product is CatalogProduct => Boolean(product));
  },
};

export function useRecentlyViewedSlugs() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
