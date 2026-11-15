"use client";

import type { ThreeElements } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";

import type { Colorway } from "@/lib/products";

import { roundedRect } from "./geometry";
import { BrassMaterial, LeatherMaterial, Stamp } from "./materials";

/** Coil: a cable wound into a bundle of four strands. */
const LOOPS = 3.75;
const COIL_RADIUS = 0.17;
const STRAND = 0.011;
/** Distance of each strand from the centre of the bundle. */
const BUNDLE = 0.0156;
const BUNDLE_HEIGHT = STRAND + BUNDLE;

/** Strap: a leather band closed around the bundle at the front of the coil. */
const STRAP_THICKNESS = 0.006;
const STRAP_LENGTH = 0.1;
const STRAP_WIDTH = 0.08;
const STRAP_HEIGHT = 0.069;
const STRAP_BEVEL = 0.0015;
const STRAP_TOP = BUNDLE_HEIGHT + STRAP_HEIGHT / 2 + STRAP_BEVEL;
/** The band passes under the bundle, so the coil rides this far off the mat. */
const LIFT = STRAP_HEIGHT / 2 + STRAP_BEVEL - BUNDLE_HEIGHT;
/** Height at which the loose end of the cable rests on the mat. */
const RESTING = STRAND - LIFT;

type CableOrganizerProps = ThreeElements["group"] & {
  colorway: Colorway;
  wordmark: THREE.Texture | null;
};

export function CableOrganizer({
  colorway,
  wordmark,
  ...props
}: CableOrganizerProps) {
  const cable = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const steps = Math.round(LOOPS * 28);

    // Starts under the strap (front, +Z) and winds clockwise seen from above.
    // Each turn sits a quarter of the way further around the bundle, so the
    // strands twist gently around one another like a hand-wound cable.
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = Math.PI / 2 - t * LOOPS * Math.PI * 2;
      const twist = Math.PI / 4 + t * LOOPS * (Math.PI / 2);
      const radius = COIL_RADIUS + BUNDLE * Math.cos(twist);
      points.push(
        new THREE.Vector3(
          radius * Math.cos(angle),
          BUNDLE_HEIGHT + BUNDLE * Math.sin(twist),
          radius * Math.sin(angle),
        ),
      );
    }

    // The loose end leaves the coil on the left and settles onto the mat.
    points.push(
      new THREE.Vector3(-0.198, 0.016, 0.1),
      new THREE.Vector3(-0.225, RESTING, 0.2),
      new THREE.Vector3(-0.28, RESTING, 0.285),
      new THREE.Vector3(-0.35, RESTING, 0.335),
    );

    const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
    const end = curve.getPoint(1);
    const heading = curve.getTangent(1).normalize();

    return {
      geometry: new THREE.TubeGeometry(curve, 460, STRAND, 10, false),
      end,
      // Cylinders are built along +Y; turn that axis to follow the cable.
      rotation: new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        heading,
      ),
    };
  }, []);

  const strap = useMemo(() => {
    const shape = roundedRect(
      new THREE.Shape(),
      STRAP_WIDTH,
      STRAP_HEIGHT,
      0.014,
    );
    shape.holes.push(
      roundedRect(
        new THREE.Path(),
        STRAP_WIDTH - STRAP_THICKNESS * 2,
        STRAP_HEIGHT - STRAP_THICKNESS * 2,
        0.009,
      ),
    );
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: STRAP_LENGTH,
      bevelEnabled: true,
      bevelThickness: STRAP_BEVEL,
      bevelSize: STRAP_BEVEL,
      bevelSegments: 2,
      curveSegments: 10,
    });
    // Centre the band on its length, then turn it to run along the cable.
    geometry.translate(0, 0, -STRAP_LENGTH / 2);
    geometry.rotateY(-Math.PI / 2);
    return geometry;
  }, []);

  return (
    <group {...props}>
      <group position-y={LIFT}>
        <mesh geometry={cable.geometry} castShadow receiveShadow>
          <meshStandardMaterial color="#a3a6a4" roughness={0.78} />
        </mesh>

        {/* Connector on the loose end. */}
        <group position={cable.end} quaternion={cable.rotation}>
          <mesh position-y={0.022} castShadow>
            <cylinderGeometry args={[0.0155, 0.0135, 0.052, 20]} />
            <meshStandardMaterial
              color="#8f9391"
              metalness={0.9}
              roughness={0.38}
            />
          </mesh>
          <mesh position-y={0.058} castShadow>
            <boxGeometry args={[0.024, 0.022, 0.0075]} />
            <meshStandardMaterial
              color="#d5d7d6"
              metalness={1}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Set slightly inside the coil's radius: the strap is straight while
            the strands curve away from it toward both ends. */}
        <group position={[0, 0, COIL_RADIUS - 0.0035]}>
          <mesh
            geometry={strap}
            position-y={BUNDLE_HEIGHT}
            castShadow
            receiveShadow
          >
            <LeatherMaterial color={colorway.leather} />
          </mesh>

          {/* Brass stud closing the strap. */}
          <group position={[0.031, STRAP_TOP, 0]}>
            <mesh position-y={0.002}>
              <cylinderGeometry args={[0.0105, 0.0115, 0.004, 28]} />
              <BrassMaterial />
            </mesh>
            <mesh position-y={0.004} scale={[1, 0.55, 1]}>
              <sphereGeometry args={[0.0085, 24, 16]} />
              <BrassMaterial />
            </mesh>
          </group>

          <Stamp
            texture={wordmark}
            width={0.052}
            color={colorway.stamp}
            metalness={colorway.stampMetalness}
            position={[-0.012, STRAP_TOP + 0.0004, 0]}
            rotation-x={-Math.PI / 2}
          />
        </group>
      </group>
    </group>
  );
}
