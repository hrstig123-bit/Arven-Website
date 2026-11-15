"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useImperativeHandle, useRef, type RefObject } from "react";
import * as THREE from "three";

import type { ProductId } from "@/lib/products";

export type CameraRigHandle = {
  /** Rotate the view by the given angles, in radians. */
  nudge: (theta: number, phi: number) => void;
};

type View = {
  target: [number, number, number];
  radius: number;
  /** Angle around the scene; 0 looks straight at the front. */
  theta: number;
  /** Angle down from vertical. */
  phi: number;
  /** How strongly the camera backs away on narrow canvases (0–1). */
  fit: number;
};

/** Shared product framings — used by the live studio and still capture. */
export const PRODUCT_VIEWS: Record<ProductId, View> = {
  "desk-mat": {
    target: [0, 0.08, 0.02],
    radius: 5.1,
    theta: 0.5,
    phi: 1.02,
    fit: 1,
  },
  "pen-holder": {
    target: [-0.82, 0.27, -0.2],
    radius: 2.7,
    theta: 0.34,
    phi: 1.16,
    fit: 0.45,
  },
  "cable-organizer": {
    target: [0.55, 0.03, 0.0],
    radius: 1.7,
    theta: 0.4,
    phi: 0.9,
    fit: 0.45,
  },
};

const views = PRODUCT_VIEWS;

const PHI_MIN = 0.5;
const PHI_MAX = 1.42;
/** Canvas aspect ratio below which the camera starts backing away. */
const COMFORTABLE_ASPECT = 1.25;
/** Seconds without input before the view starts to drift. */
const IDLE_AFTER = 3.5;

function createRig(view: View, still: boolean) {
  return {
    // Starts wide and off to the side, then settles: a short dolly-in.
    theta: view.theta - (still ? 0 : 0.55),
    phi: view.phi - (still ? 0 : 0.12),
    radius: view.radius * (still ? 1 : 1.22),
    target: new THREE.Vector3(...view.target),
    goalTheta: view.theta,
    goalPhi: view.phi,
    goalRadius: view.radius,
    goalTarget: new THREE.Vector3(...view.target),
    fit: view.fit,
    dragging: false,
    idleFor: 0,
    sway: 0,
  };
}

type CameraRigProps = {
  product: ProductId;
  controls: RefObject<CameraRigHandle | null>;
  /** Reduced motion: no dolly-in and no idle drift. */
  still: boolean;
};

/**
 * Orbit camera for the showcase. Dragging rotates the view, selecting a
 * product glides to its close-up, and after a few idle seconds the camera
 * drifts gently so the scene never sits completely still.
 */
export function CameraRig({ product, controls, still }: CameraRigProps) {
  const rig = useRef(createRig(views[product], still));
  const canvas = useThree((state) => state.gl.domElement);

  // Glide to the selected product, taking the shortest way around.
  useEffect(() => {
    const state = rig.current;
    const view = views[product];
    const turns = Math.round((state.goalTheta - view.theta) / (Math.PI * 2));
    state.goalTheta = view.theta + turns * Math.PI * 2;
    state.goalPhi = view.phi;
    state.goalRadius = view.radius;
    state.goalTarget.set(...view.target);
    state.fit = view.fit;
    state.idleFor = 0;
  }, [product]);

  useImperativeHandle(
    controls,
    () => ({
      nudge(theta, phi) {
        const state = rig.current;
        state.goalTheta += theta;
        state.goalPhi = THREE.MathUtils.clamp(
          state.goalPhi + phi,
          PHI_MIN,
          PHI_MAX,
        );
        state.idleFor = 0;
      },
    }),
    [],
  );

  // Drag to orbit. Touch drags only rotate horizontally, leaving vertical
  // swipes to scroll the page (the canvas sets `touch-action: pan-y`).
  useEffect(() => {
    const state = rig.current;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastY = event.clientY;
      state.dragging = true;
      canvas.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;

      state.goalTheta -= dx * 0.0065;
      if (event.pointerType !== "touch") {
        state.goalPhi = THREE.MathUtils.clamp(
          state.goalPhi - dy * 0.004,
          PHI_MIN,
          PHI_MAX,
        );
      }
      state.idleFor = 0;
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      state.dragging = false;
      if (canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerEnd);
    canvas.addEventListener("pointercancel", onPointerEnd);
    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerEnd);
      canvas.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [canvas]);

  useFrame(({ camera, size, clock }, rawDelta) => {
    const state = rig.current;
    // Clamp so a background tab resuming does not cause a jump.
    const delta = Math.min(rawDelta, 0.1);
    // Target leads, radius trails — product changes feel like a soft glide.
    const angleEase = 1 - Math.exp(-delta * 3.4);
    const targetEase = 1 - Math.exp(-delta * 4.8);
    const radiusEase = 1 - Math.exp(-delta * 2.35);

    state.theta += (state.goalTheta - state.theta) * angleEase;
    state.phi += (state.goalPhi - state.phi) * angleEase;
    state.radius += (state.goalRadius - state.radius) * radiusEase;
    state.target.lerp(state.goalTarget, targetEase);

    state.idleFor = state.dragging ? 0 : state.idleFor + delta;
    const idle = !still && state.idleFor > IDLE_AFTER ? 1 : 0;
    state.sway += (idle - state.sway) * (1 - Math.exp(-delta * 1.2));
    const theta =
      state.theta + Math.sin(clock.elapsedTime * 0.32) * 0.11 * state.sway;

    // Back away on narrow (portrait) canvases so the set still fits.
    const aspect = size.width / Math.max(size.height, 1);
    const narrow = Math.max(1, COMFORTABLE_ASPECT / aspect);
    const radius = state.radius * Math.pow(narrow, state.fit);

    const sinPhi = Math.sin(state.phi);
    camera.position.set(
      state.target.x + radius * sinPhi * Math.sin(theta),
      state.target.y + radius * Math.cos(state.phi),
      state.target.z + radius * sinPhi * Math.cos(theta),
    );
    camera.lookAt(state.target);
  });

  return null;
}
