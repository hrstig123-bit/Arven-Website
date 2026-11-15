"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import type { RefObject } from "react";
import * as THREE from "three";

import { getColorway, type ProductId } from "@/lib/products";
import { showcase, useShowcase } from "@/lib/showcase-store";

import { CableOrganizer } from "./CableOrganizer";
import { CameraRig, type CameraRigHandle } from "./CameraRig";
import { DeskMat, MAT_TOP } from "./DeskMat";
import { PenHolder } from "./PenHolder";
import { ProductFocus } from "./ProductFocus";
import { useWordmarkTexture } from "./textures";

/** Pointer travel (px) below which a press counts as a click, not a drag. */
const CLICK_TOLERANCE = 6;

type DeskSceneProps = {
  controls: RefObject<CameraRigHandle | null>;
  still: boolean;
  /** Reports whether the pointer is over an object that can be selected. */
  onHover: (hovering: boolean) => void;
};

export function DeskScene({ controls, still, onHover }: DeskSceneProps) {
  const { product, colorway: colorwayId } = useShowcase();
  const colorway = getColorway(colorwayId);
  const wordmark = useWordmarkTexture();

  /** Pointer handlers that make an object select its product when clicked. */
  const selectable = (id: ProductId) => ({
    onClick: (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation();
      if (event.delta <= CLICK_TOLERANCE) showcase.setProduct(id);
    },
    onPointerOver: (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      onHover(id !== product);
    },
    onPointerOut: () => onHover(false),
  });

  return (
    <>
      <CameraRig product={product} controls={controls} still={still} />

      <ambientLight intensity={0.22} />
      <directionalLight
        position={[-3.2, 5.5, 2.6]}
        intensity={1.68}
        color="#fff1e0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.01}
        shadow-radius={5}
      >
        <orthographicCamera
          attach="shadow-camera"
          args={[-2.2, 2.2, 1.6, -1.6, 0.5, 12]}
        />
      </directionalLight>

      {/* Studio lighting built from soft panels; no HDR file to download. */}
      <Environment resolution={512} frames={1} environmentIntensity={0.7}>
        <mesh scale={30}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#b9b0a2" side={THREE.BackSide} />
        </mesh>
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#fff6ea"
          position={[0, 6, 0]}
          rotation-x={Math.PI / 2}
          scale={[9, 9, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#ffe6c7"
          position={[-6, 2.5, 2]}
          rotation-y={Math.PI / 2}
          scale={[7, 3.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#dfe7f2"
          position={[6, 2, -2]}
          rotation-y={-Math.PI / 2}
          scale={[7, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#ffffff"
          position={[0, 2.5, -7]}
          scale={[10, 2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.85}
          color="#fff8f0"
          position={[0, 3.2, 5]}
          scale={4}
        />
      </Environment>

      <ProductFocus id="desk-mat" still={still}>
        <DeskMat
          colorway={colorway}
          wordmark={wordmark}
          {...selectable("desk-mat")}
        />
      </ProductFocus>
      <ProductFocus id="pen-holder" still={still}>
        <PenHolder
          colorway={colorway}
          wordmark={wordmark}
          position={[-0.82, MAT_TOP, -0.2]}
          {...selectable("pen-holder")}
        />
      </ProductFocus>
      <ProductFocus id="cable-organizer" still={still}>
        <CableOrganizer
          colorway={colorway}
          wordmark={wordmark}
          position={[0.6, MAT_TOP, -0.08]}
          {...selectable("cable-organizer")}
        />
      </ProductFocus>

      {/* Soft shadow that grounds the set on the page. Baked once: nothing
          in the scene moves. */}
      <ContactShadows
        position={[0, -0.001, 0]}
        scale={7}
        far={1.2}
        blur={2.6}
        opacity={0.5}
        resolution={512}
        color="#3b2c20"
        frames={1}
      />
    </>
  );
}
