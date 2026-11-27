"use client";

import { Button } from "@/components/ui/Button";
import type { ProductId } from "@/lib/products";
import { showcase } from "@/lib/showcase-store";

type StudioCtaProps = {
  showcaseId: ProductId;
};

/** Selects the matching 3D prototype and scrolls to the homepage studio. */
export function StudioCta({ showcaseId }: StudioCtaProps) {
  return (
    <Button
      href={`/?product=${showcaseId}#studio`}
      variant="outline-ivory"
      onClick={() => showcase.setProduct(showcaseId)}
    >
      View in 3D studio
    </Button>
  );
}
