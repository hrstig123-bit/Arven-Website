"use client";

import type { ThreeElements } from "@react-three/fiber";
import { useMemo, type ReactNode } from "react";
import * as THREE from "three";

import type { Colorway } from "@/lib/products";

import { softProfile } from "./geometry";
import { BrassMaterial, LeatherMaterial } from "./materials";
import { getWalnutMap, WORDMARK_ASPECT } from "./textures";

const RADIUS = 0.2;
const HEIGHT = 0.44;
const WALL = 0.036;
const FLOOR = 0.07;
const FOOT = 0.022;
const INNER = RADIUS - WALL;

const ENGRAVING_WIDTH = 0.21;
const ENGRAVING_ARC = ENGRAVING_WIDTH / RADIUS;

type PenProps = {
  /** Direction the pen leans toward, as an angle around the vessel. */
  azimuth: number;
  length: number;
  radius: number;
  /** Radial segments: 6 gives a hexagonal pencil. */
  sides?: number;
  /** Material of the barrel. */
  children: ReactNode;
  /** Material of the cap at the upper end. */
  cap: ReactNode;
};

/** A pen resting on the vessel's floor and leaning against its rim. */
function Pen({ azimuth, length, radius, sides = 20, children, cap }: PenProps) {
  const { position, tilt } = useMemo(() => {
    const foot = new THREE.Vector2(-(INNER - 0.03), FLOOR + radius);
    const rim = new THREE.Vector2(INNER - radius - 0.004, HEIGHT + radius * 0.4);
    const direction = rim.clone().sub(foot).normalize();
    const centre = foot.clone().addScaledVector(direction, length / 2);
    const position: [number, number, number] = [centre.x, centre.y, 0.034];
    return { position, tilt: Math.atan2(direction.x, direction.y) };
  }, [length, radius]);

  const capLength = length * 0.09;

  return (
    <group rotation-y={azimuth}>
      {/* Offset sideways so the pens pass one another instead of crossing. */}
      <group position={position} rotation-z={-tilt}>
        <mesh castShadow>
          <cylinderGeometry args={[radius, radius, length, sides]} />
          {children}
        </mesh>
        <mesh position-y={length / 2 - capLength / 2 + 0.001} castShadow>
          <cylinderGeometry
            args={[radius * 1.08, radius * 1.08, capLength, sides]}
          />
          {cap}
        </mesh>
      </group>
    </group>
  );
}

type PenHolderProps = ThreeElements["group"] & {
  colorway: Colorway;
  wordmark: THREE.Texture | null;
};

export function PenHolder({ colorway, wordmark, ...props }: PenHolderProps) {
  // Cross-section of the turned vessel, from the centre of the underside,
  // up the outer wall, over the rim and down to the centre of the inner floor.
  const profile = useMemo(
    () =>
      softProfile(
        [
          [0, 0],
          [RADIUS, 0],
          [RADIUS, HEIGHT],
          [INNER, HEIGHT],
          [INNER, FLOOR],
          [0, FLOOR],
        ],
        0.011,
      ),
    [],
  );

  return (
    <group {...props}>
      {/* Leather foot, slightly recessed under the vessel. */}
      <mesh position-y={FOOT / 2} castShadow>
        <cylinderGeometry args={[RADIUS - 0.012, RADIUS - 0.012, FOOT, 64]} />
        <LeatherMaterial color={colorway.leather} grain={false} />
      </mesh>

      <group position-y={FOOT}>
        <mesh castShadow receiveShadow>
          <latheGeometry args={[profile, 96]} />
          <meshStandardMaterial
            map={getWalnutMap()}
            roughness={0.52}
            metalness={0}
          />
        </mesh>

        {/* Brass inlay set into the wall, near the base. */}
        <mesh position-y={0.075} rotation-x={Math.PI / 2}>
          <torusGeometry args={[RADIUS, 0.0045, 12, 96]} />
          <BrassMaterial />
        </mesh>

        {/* Engraved wordmark: a curved patch hugging the wall, facing front. */}
        {wordmark && (
          <mesh position-y={HEIGHT * 0.56} rotation-y={0.3}>
            <cylinderGeometry
              args={[
                RADIUS + 0.0012,
                RADIUS + 0.0012,
                ENGRAVING_WIDTH / WORDMARK_ASPECT,
                32,
                1,
                true,
                -ENGRAVING_ARC / 2,
                ENGRAVING_ARC,
              ]}
            />
            <meshStandardMaterial
              color="#24150c"
              map={wordmark}
              transparent
              depthWrite={false}
              roughness={0.9}
              polygonOffset
              polygonOffsetFactor={-4}
            />
          </mesh>
        )}

        <Pen
          azimuth={0.5}
          length={0.66}
          radius={0.0105}
          cap={<meshStandardMaterial color="#303432" roughness={0.5} />}
        >
          <BrassMaterial roughness={0.36} />
        </Pen>
        <Pen
          azimuth={2.7}
          length={0.6}
          radius={0.0115}
          sides={6}
          cap={<meshStandardMaterial color="#eae6dd" roughness={0.6} />}
        >
          <meshStandardMaterial color="#303432" roughness={0.55} />
        </Pen>
        <Pen
          azimuth={4.6}
          length={0.7}
          radius={0.012}
          cap={<BrassMaterial />}
        >
          <meshStandardMaterial color="#e6e0d3" roughness={0.4} />
        </Pen>
      </group>
    </group>
  );
}
