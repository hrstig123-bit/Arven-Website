"use client";

import { useSyncExternalStore } from "react";

import type { CatalogImage } from "@/lib/catalog";

type LightboxState = {
  open: boolean;
  images: CatalogImage[];
  index: number;
  productName: string;
};

type QuickViewState = {
  open: boolean;
  slug: string | null;
};

type ExperienceState = {
  lightbox: LightboxState;
  quickView: QuickViewState;
  searchOpen: boolean;
  cursorLabel: string | null;
};

const initialState: ExperienceState = {
  lightbox: {
    open: false,
    images: [],
    index: 0,
    productName: "",
  },
  quickView: {
    open: false,
    slug: null,
  },
  searchOpen: false,
  cursorLabel: null,
};

let state = initialState;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function setState(next: ExperienceState) {
  state = next;
  emit();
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

function getServerSnapshot(): ExperienceState {
  return initialState;
}

export const experience = {
  openLightbox(input: {
    images: CatalogImage[];
    index?: number;
    productName: string;
  }) {
    if (input.images.length === 0) return;
    setState({
      ...state,
      lightbox: {
        open: true,
        images: input.images,
        index: Math.min(
          Math.max(input.index ?? 0, 0),
          input.images.length - 1,
        ),
        productName: input.productName,
      },
    });
  },

  setLightboxIndex(index: number) {
    if (!state.lightbox.open) return;
    const max = state.lightbox.images.length - 1;
    setState({
      ...state,
      lightbox: {
        ...state.lightbox,
        index: Math.min(Math.max(index, 0), max),
      },
    });
  },

  closeLightbox() {
    setState({
      ...state,
      lightbox: { ...state.lightbox, open: false },
    });
  },

  openQuickView(slug: string) {
    setState({
      ...state,
      quickView: { open: true, slug },
    });
  },

  closeQuickView() {
    setState({
      ...state,
      quickView: { open: false, slug: null },
    });
  },

  openSearch() {
    setState({ ...state, searchOpen: true });
  },

  closeSearch() {
    if (!state.searchOpen) return;
    setState({ ...state, searchOpen: false });
  },

  toggleSearch() {
    setState({ ...state, searchOpen: !state.searchOpen });
  },

  setCursorLabel(label: string | null) {
    if (state.cursorLabel === label) return;
    setState({ ...state, cursorLabel: label });
  },
};

export function useExperience() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
