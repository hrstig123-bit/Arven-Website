"use client";

import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { getLeatherBump, WORDMARK_ASPECT } from "./textures";

type StandardMaterialProps = ThreeElements["meshStandardMaterial"];

type TintedMaterialProps = Omit<StandardMaterialProps, "color"> & {
  color: string;
};

/**
 * Standard material whose colour eases toward `color` instead of snapping,
 * so switching colourway reads as the leather being re-dyed.
 */
export function TintedMaterial({ color, ...props }: TintedMaterialProps) {
  const material = useRef<THREE.MeshStandardMaterial>(null);
  // Only the first colour is handed to three; later ones are eased per frame.
  const [initialColor] = useState(color);
  const target = useMemo(() => new THREE.Color(color), [color]);

  useFrame((_, delta) => {
    material.current?.color.lerp(target, 1 - Math.exp(-delta * 5));
  });

  return <meshStandardMaterial ref={material} color={initialColor} {...props} />;
}

/** Full-grain leather in the active colourway. */
export function LeatherMaterial({
  color,
  grain = true,
  ...props
}: TintedMaterialProps & { grain?: boolean }) {
  return (
    <TintedMaterial
      color={color}
      roughness={0.66}
      metalness={0}
      bumpMap={grain ? getLeatherBump() : null}
      bumpScale={2.6}
      {...props}
    />
  );
}

export function BrassMaterial(props: StandardMaterialProps) {
  return (
    <meshStandardMaterial
      color="#c9a45e"
      metalness={1}
      roughness={0.3}
      {...props}
    />
  );
}

type StampProps = ThreeElements["mesh"] & {
  texture: THREE.Texture | null;
  /** Width of the stamp; the height follows from the wordmark's ratio. */
  width: number;
  color: string;
  metalness: number;
};

/** The ARVEN wordmark, foil-stamped onto a flat surface. */
export function Stamp({ texture, width, color, metalness, ...props }: StampProps) {
  if (!texture) return null;

  return (
    <mesh {...props}>
      <planeGeometry args={[width, width / WORDMARK_ASPECT]} />
      <TintedMaterial
        color={color}
        map={texture}
        transparent
        depthWrite={false}
        metalness={metalness}
        roughness={0.38}
        polygonOffset
        polygonOffsetFactor={-4}
      />
    </mesh>
  );
}
