"use client";

import { useEffect } from "react";

import { ProductQuickView } from "@/components/products/ProductQuickView";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { BackToTop } from "@/components/ui/BackToTop";
import { CursorFollower } from "@/components/ui/CursorFollower";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { recentlyViewed } from "@/lib/recently-viewed";
import { wishlist } from "@/lib/wishlist-store";

/** Mounts global experience layers once (cursor, lightbox, search, quick view). */
export function ExperienceRoot() {
  useEffect(() => {
    recentlyViewed.hydrate();
    wishlist.hydrate();
  }, []);

  return (
    <>
      <CursorFollower />
      <ScrollProgress />
      <BackToTop />
      <SearchOverlay />
      <ImageLightbox />
      <ProductQuickView />
    </>
  );
}
