"use client";

import type { ThreeElements } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import type { Colorway } from "@/lib/products";

import { roundedRect } from "./geometry";
import { LeatherMaterial, Stamp, TintedMaterial } from "./materials";

const WIDTH = 2.6;
const DEPTH = 1.3;
const CORNER = 0.07;
const THICKNESS = 0.02;
const BEVEL = 0.007;

/** Height of the mat's top surface; the other objects stand on it. */
export const MAT_TOP = THICKNESS + BEVEL * 2;

const STITCH_INSET = 0.055;
const STITCH_COUNT = 190;
const STITCH_RADIUS = 0.0042;

type DeskMatProps = ThreeElements["group"] & {
  colorway: Colorway;
  wordmark: THREE.Texture | null;
};

export function DeskMat({ colorway, wordmark, ...props }: DeskMatProps) {
  const stitches = useRef<THREE.InstancedMesh>(null);

  const geometry = useMemo(() => {
    const mat = new THREE.ExtrudeGeometry(
      roundedRect(new THREE.Shape(), WIDTH, DEPTH, CORNER),
      {
        depth: THICKNESS,
        bevelEnabled: true,
        bevelThickness: BEVEL,
        bevelSize: BEVEL,
        bevelSegments: 4,
        curveSegments: 16,
      },
    );
    // Extruded along +Z; lay it flat with its underside on the ground.
    mat.rotateX(-Math.PI / 2);
    mat.translate(0, BEVEL, 0);
    return mat;
  }, []);

  // One stitch per segment of a path inset from the edge of the mat.
  const stitchLayout = useMemo(() => {
    const path = roundedRect(
      new THREE.Path(),
      WIDTH - STITCH_INSET * 2,
      DEPTH - STITCH_INSET * 2,
      CORNER - STITCH_INSET * 0.4,
    );
    const points = path.getSpacedPoints(STITCH_COUNT);
    const pitch = points[0].distanceTo(points[1]);
    return { points, length: pitch * 0.56 };
  }, []);

  useLayoutEffect(() => {
    const mesh = stitches.current;
    if (!mesh) return;

    const up = new THREE.Vector3(0, 1, 0);
    const direction = new THREE.Vector3();
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const scale = new THREE.Vector3(1, 1, 1);
    const { points } = stitchLayout;

    for (let i = 0; i < STITCH_COUNT; i++) {
      const from = points[i];
      const to = points[i + 1];
      // Shape space (x, y) lies on the mat as (x, -z).
      direction.set(to.x - from.x, 0, -(to.y - from.y)).normalize();
      position.set(
        (from.x + to.x) / 2,
        MAT_TOP + STITCH_RADIUS * 0.25,
        -(from.y + to.y) / 2,
      );
      rotation.setFromUnitVectors(up, direction);
      matrix.compose(position, rotation, scale);
      mesh.setMatrixAt(i, matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [stitchLayout]);

  return (
    <group {...props}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <LeatherMaterial color={colorway.leather} />
      </mesh>

      <instancedMesh
        ref={stitches}
        args={[undefined, undefined, STITCH_COUNT]}
        frustumCulled={false}
      >
        <capsuleGeometry args={[STITCH_RADIUS, stitchLayout.length, 3, 8]} />
        <TintedMaterial color={colorway.thread} roughness={0.85} />
      </instancedMesh>

      <Stamp
        texture={wordmark}
        width={0.4}
        color={colorway.stamp}
        metalness={colorway.stampMetalness}
        position={[WIDTH / 2 - 0.34, MAT_TOP + 0.0006, DEPTH / 2 - 0.17]}
        rotation-x={-Math.PI / 2}
      />
    </group>
  );
}
