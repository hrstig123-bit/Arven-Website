"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";

import type { ProductId } from "@/lib/products";
import { products } from "@/lib/products";

const CaptureCanvas = dynamic(
  () => import("@/components/three/CaptureCanvas"),
  { ssr: false },
);

const IDS = new Set(products.map((product) => product.id));

function CaptureStage() {
  const params = useSearchParams();
  const product = useMemo(() => {
    const value = params.get("product") ?? "desk-mat";
    return (IDS.has(value as ProductId) ? value : "desk-mat") as ProductId;
  }, [params]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ivory">
      <div
        id="capture-frame"
        className="relative aspect-square w-full max-w-[min(100vw,100vh)] bg-ivory"
      >
        <CaptureCanvas product={product} />
      </div>
      <p className="eyebrow pointer-events-none absolute bottom-4 left-4 text-graphite/40">
        Capture · {product}
      </p>
    </div>
  );
}

/**
 * Internal still-capture surface for Collection 01 prototypes.
 * Not linked from the public homepage.
 */
export default function CapturePage() {
  return (
    <Suspense
      fallback={<div className="fixed inset-0 z-[200] bg-ivory" />}
    >
      <CaptureStage />
    </Suspense>
  );
}
