"use client";

import { useSyncExternalStore } from "react";

import {
  defaultColorway,
  defaultProduct,
  type ColorwayId,
  type ProductId,
} from "@/lib/products";

type ShowcaseState = {
  product: ProductId;
  colorway: ColorwayId;
};

const initialState: ShowcaseState = {
  product: defaultProduct,
  colorway: defaultColorway,
};

let state = initialState;
const listeners = new Set<() => void>();

function setState(patch: Partial<ShowcaseState>) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Tiny shared store for the 3D studio, so any section of the page (product
 * cards, edition panels) can point the showcase at a product or colourway.
 */
export const showcase = {
  setProduct: (product: ProductId) => setState({ product }),
  setColorway: (colorway: ColorwayId) => setState({ colorway }),
};

export function useShowcase() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState,
  );
}
