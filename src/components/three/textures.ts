"use client";

import { useEffect, useState } from "react";
import * as THREE from "three";

import { serif } from "@/lib/fonts";

/**
 * Procedural textures for the 3D prototypes. Everything is drawn to a canvas
 * at runtime, so the showcase ships no texture files and makes no extra
 * network requests.
 */

/** Small deterministic PRNG so the textures look identical on every visit. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas is not available");
  return { canvas, context };
}

let leatherBump: THREE.CanvasTexture | undefined;

/** Tileable pebbled grain, used as a bump map on every leather surface. */
export function getLeatherBump() {
  if (leatherBump) return leatherBump;

  const size = 512;
  const { canvas, context } = createCanvas(size, size);
  const random = mulberry32(7);

  context.fillStyle = "#7d7d7d";
  context.fillRect(0, 0, size, size);

  // Each pebble is a soft light dome with a darker crease around it. Pebbles
  // near an edge are drawn again on the opposite side so the tile wraps.
  for (let i = 0; i < 5200; i++) {
    const x = random() * size;
    const y = random() * size;
    const radius = 3 + random() * 6;
    const lift = 0.1 + random() * 0.22;

    for (const dx of [-size, 0, size]) {
      for (const dy of [-size, 0, size]) {
        const cx = x + dx;
        const cy = y + dy;
        if (
          cx < -radius ||
          cy < -radius ||
          cx > size + radius ||
          cy > size + radius
        ) {
          continue;
        }
        const gradient = context.createRadialGradient(cx, cy, 0, cx, cy, radius);
        gradient.addColorStop(0, `rgba(255,255,255,${lift})`);
        gradient.addColorStop(0.7, "rgba(255,255,255,0)");
        gradient.addColorStop(1, `rgba(0,0,0,${lift * 0.9})`);
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(cx, cy, radius, 0, Math.PI * 2);
        context.fill();
      }
    }
  }

  leatherBump = new THREE.CanvasTexture(canvas);
  leatherBump.wrapS = leatherBump.wrapT = THREE.RepeatWrapping;
  leatherBump.repeat.set(1.5, 1.5);
  leatherBump.anisotropy = 4;
  return leatherBump;
}

let walnutMap: THREE.CanvasTexture | undefined;

/** Walnut colour map with the grain running along V (up the turned vessel). */
export function getWalnutMap() {
  if (walnutMap) return walnutMap;

  const width = 1024;
  const height = 512;
  const { canvas, context } = createCanvas(width, height);
  const random = mulberry32(21);

  context.fillStyle = "#6b4630";
  context.fillRect(0, 0, width, height);

  /** Draws one wavering grain line, repeated so it wraps horizontally. */
  const streak = (
    x: number,
    lineWidth: number,
    color: string,
    amplitude: number,
  ) => {
    const frequency = 0.004 + random() * 0.01;
    const phase = random() * Math.PI * 2;
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    for (const offset of [-width, 0, width]) {
      context.beginPath();
      for (let y = -8; y <= height + 8; y += 8) {
        const px =
          x + offset + Math.sin(y * frequency + phase) * amplitude;
        if (y === -8) context.moveTo(px, y);
        else context.lineTo(px, y);
      }
      context.stroke();
    }
  };

  // Broad tonal bands first, then progressively finer grain on top.
  for (let i = 0; i < 26; i++) {
    const dark = random() > 0.45;
    streak(
      random() * width,
      30 + random() * 90,
      dark
        ? `rgba(48,28,16,${0.14 + random() * 0.22})`
        : `rgba(170,118,78,${0.1 + random() * 0.16})`,
      10 + random() * 22,
    );
  }
  for (let i = 0; i < 70; i++) {
    streak(
      random() * width,
      3 + random() * 9,
      `rgba(40,22,12,${0.08 + random() * 0.16})`,
      8 + random() * 20,
    );
  }
  for (let i = 0; i < 130; i++) {
    const dark = random() > 0.3;
    streak(
      random() * width,
      1 + random() * 2,
      dark
        ? `rgba(30,16,8,${0.1 + random() * 0.18})`
        : `rgba(196,146,102,${0.06 + random() * 0.12})`,
      4 + random() * 12,
    );
  }

  walnutMap = new THREE.CanvasTexture(canvas);
  walnutMap.wrapS = THREE.RepeatWrapping;
  walnutMap.colorSpace = THREE.SRGBColorSpace;
  walnutMap.anisotropy = 8;
  return walnutMap;
}

/** Width : height of the wordmark texture; stamp planes use the same ratio. */
export const WORDMARK_ASPECT = 4;

/**
 * The ARVEN wordmark in white on transparent, tinted by the material it is
 * applied to. Letters are placed one by one so the tracking matches the
 * wordmark used across the site in every browser.
 */
function createWordmarkTexture(fontFamily: string) {
  const width = 1024;
  const height = width / WORDMARK_ASPECT;
  const { canvas, context } = createCanvas(width, height);

  const fontSize = 168;
  const tracking = fontSize * 0.3;
  const letters = ["A", "R", "V", "E", "N"];

  context.font = `500 ${fontSize}px ${fontFamily}, Georgia, serif`;
  context.textBaseline = "alphabetic";
  context.fillStyle = "#ffffff";

  const widths = letters.map((letter) => context.measureText(letter).width);
  const total =
    widths.reduce((sum, w) => sum + w, 0) + tracking * (letters.length - 1);

  let x = (width - total) / 2;
  const baseline = height / 2 + fontSize * 0.32;
  letters.forEach((letter, index) => {
    context.fillText(letter, x, baseline);
    x += widths[index] + tracking;
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Shared across showcase + capture so the stamp is drawn once. */
let wordmarkCache: THREE.CanvasTexture | null = null;

function waitFrames(count: number) {
  return new Promise<void>((resolve) => {
    const step = (left: number) => {
      if (left <= 0) resolve();
      else requestAnimationFrame(() => step(left - 1));
    };
    step(count);
  });
}

/**
 * Wordmark texture, created once the brand serif has loaded so the stamp is
 * never drawn in a fallback font. Returns null until it is ready.
 */
export function useWordmarkTexture() {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(
    () => wordmarkCache,
  );

  useEffect(() => {
    if (wordmarkCache) return;

    let cancelled = false;
    const family = serif.style.fontFamily;
    const face = `500 168px ${family}`;

    async function prepare() {
      await document.fonts.ready;
      try {
        await document.fonts.load(face, "ARVEN");
      } catch {
        // Proceed; Georgia fallback still stamps a readable wordmark.
      }
      // Let the face settle before measuring — avoids a first-paint race.
      await waitFrames(2);
      if (!document.fonts.check(face, "ARVEN")) {
        await new Promise((resolve) => setTimeout(resolve, 140));
        try {
          await document.fonts.load(face, "ARVEN");
        } catch {
          /* ignore */
        }
        await waitFrames(1);
      }
      if (cancelled) return;
      wordmarkCache = createWordmarkTexture(family);
      setTexture(wordmarkCache);
    }

    prepare();
    return () => {
      cancelled = true;
    };
  }, []);

  return texture;
}
