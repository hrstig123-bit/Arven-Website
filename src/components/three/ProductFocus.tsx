"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, type ReactNode } from "react";
import * as THREE from "three";

import type { ProductId } from "@/lib/products";
import { useShowcase } from "@/lib/showcase-store";

/** Subtle rise when a product is selected — desk mat stays nearly flush. */
const LIFT: Record<ProductId, number> = {
  "desk-mat": 0.01,
  "pen-holder": 0.03,
  "cable-organizer": 0.024,
};

type ProductFocusProps = {
  id: ProductId;
  /** Skip motion for capture / reduced-motion. */
  still?: boolean;
  children: ReactNode;
};

/**
 * Shared selection highlight: eases the active product up so the chosen
 * object reads clearly without outlines or material hacks.
 */
export function ProductFocus({ id, still = false, children }: ProductFocusProps) {
  const group = useRef<THREE.Group>(null);
  const lift = useRef(0);
  const { product } = useShowcase();

  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;
    const goal = !still && product === id ? LIFT[id] : 0;
    lift.current += (goal - lift.current) * (1 - Math.exp(-delta * 5.2));
    node.position.y = lift.current;
  });

  return <group ref={group}>{children}</group>;
}
