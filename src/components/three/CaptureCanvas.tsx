"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";

import type { ProductId } from "@/lib/products";
import { showcase } from "@/lib/showcase-store";

import type { CameraRigHandle } from "./CameraRig";
import { DeskScene } from "./DeskScene";

declare global {
  interface Window {
    __ARVEN_CAPTURE_READY?: boolean;
    __ARVEN_CAPTURE_PRODUCT?: ProductId;
  }
}

type CaptureCanvasProps = {
  product: ProductId;
};

/**
 * Signals when fonts are loaded and the camera has settled, so an external
 * capture script can read the canvas safely.
 */
function CaptureReady({ product }: { product: ProductId }) {
  const frames = useRef(0);
  const fontsReady = useRef(false);
  const signaled = useRef(false);

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) fontsReady.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useFrame(() => {
    if (signaled.current || !fontsReady.current) return;
    frames.current += 1;
    // Wait for ContactShadows / Environment bake + settled camera frames.
    if (frames.current === 60) {
      signaled.current = true;
      window.__ARVEN_CAPTURE_READY = true;
      window.__ARVEN_CAPTURE_PRODUCT = product;
    }
  });

  return null;
}

/**
 * Offline-friendly studio canvas used to render branded product stills.
 * Opaque ivory clear colour, preserveDrawingBuffer for toDataURL export.
 * Loaded with ssr:false from /capture — no client-mount gate needed.
 */
export default function CaptureCanvas({ product }: CaptureCanvasProps) {
  const controls = useRef<CameraRigHandle | null>(null);

  useEffect(() => {
    window.__ARVEN_CAPTURE_READY = false;
    showcase.setColorway("brown");
    showcase.setProduct(product);
    return () => {
      window.__ARVEN_CAPTURE_READY = false;
    };
  }, [product]);

  return (
    <Canvas
      shadows
      dpr={2}
      frameloop="always"
      camera={{ fov: 28, near: 0.1, far: 60, position: [3.4, 3.6, 5.6] }}
      gl={{
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
        toneMapping: THREE.NeutralToneMapping,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#e0d5c5", 1);
      }}
      className="size-full"
    >
      <DeskScene controls={controls} still onHover={() => undefined} />
      <CaptureReady product={product} />
    </Canvas>
  );
}
