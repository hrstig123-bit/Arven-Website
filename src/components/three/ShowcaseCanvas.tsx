"use client";

import { Canvas } from "@react-three/fiber";
import { useState, useSyncExternalStore, type RefObject } from "react";
import * as THREE from "three";

import { cn } from "@/lib/cn";

import type { CameraRigHandle } from "./CameraRig";
import { DeskScene } from "./DeskScene";

type ShowcaseCanvasProps = {
  /** Render frames only while the showcase is on screen. */
  active: boolean;
  /** Reduced motion: skip the camera's dolly-in and idle drift. */
  still: boolean;
  controls: RefObject<CameraRigHandle | null>;
};

function subscribeNarrow(onStoreChange: () => void) {
  const mq = window.matchMedia("(max-width: 768px)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function useNarrowViewport() {
  return useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia("(max-width: 768px)").matches,
    () => false,
  );
}

/**
 * WebGL stage for the product showcase. Loaded on demand (see Showcase.tsx),
 * so three.js stays out of the initial page bundle.
 */
export default function ShowcaseCanvas({
  active,
  still,
  controls,
}: ShowcaseCanvasProps) {
  const [hovering, setHovering] = useState(false);
  const narrow = useNarrowViewport();

  return (
    <div
      className={cn(
        "size-full origin-center",
        !still && "animate-stage-enter",
      )}
    >
      <Canvas
        shadows
        dpr={narrow ? [1, 1.5] : [1, 1.75]}
        frameloop={active ? "always" : "never"}
        camera={{ fov: 28, near: 0.1, far: 60, position: [3.4, 3.6, 5.6] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.NeutralToneMapping,
        }}
        // Horizontal drags rotate the scene; vertical swipes scroll the page.
        style={{ touchAction: "pan-y" }}
        className={cn(
          "select-none",
          hovering ? "cursor-pointer" : "cursor-grab active:cursor-grabbing",
        )}
      >
        <DeskScene controls={controls} still={still} onHover={setHovering} />
      </Canvas>
    </div>
  );
}
