import * as THREE from "three";

/** Rounded rectangle centred on the origin, wound counter-clockwise. */
export function roundedRect<T extends THREE.Path>(
  path: T,
  width: number,
  height: number,
  radius: number,
): T {
  const x = -width / 2;
  const y = -height / 2;
  const half = Math.PI / 2;

  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.absarc(x + width - radius, y + radius, radius, -half, 0, false);
  path.lineTo(x + width, y + height - radius);
  path.absarc(x + width - radius, y + height - radius, radius, 0, half, false);
  path.lineTo(x + radius, y + height);
  path.absarc(x + radius, y + height - radius, radius, half, Math.PI, false);
  path.lineTo(x, y + radius);
  path.absarc(x + radius, y + radius, radius, Math.PI, half * 3, false);
  return path;
}

/**
 * Turns a polyline of corners into a lathe profile with softened corners.
 *
 * LatheGeometry averages normals between neighbouring segments, so a long
 * straight wall would shade like a barrel if it ran directly into a rounded
 * corner. A guard point just past each corner keeps the walls flat.
 */
export function softProfile(
  corners: [radius: number, height: number][],
  rounding: number,
  segments = 5,
) {
  const points: THREE.Vector2[] = [];
  const guard = rounding * 0.6;
  const vectors = corners.map(([x, y]) => new THREE.Vector2(x, y));

  vectors.forEach((corner, index) => {
    const previous = vectors[index - 1];
    const next = vectors[index + 1];
    if (!previous || !next) {
      points.push(corner.clone());
      return;
    }

    const incoming = corner.clone().sub(previous).normalize();
    const outgoing = next.clone().sub(corner).normalize();
    const start = corner.clone().addScaledVector(incoming, -rounding);
    const end = corner.clone().addScaledVector(outgoing, rounding);

    points.push(start.clone().addScaledVector(incoming, -guard));
    for (let step = 0; step <= segments; step++) {
      const t = step / segments;
      // Quadratic Bézier from `start` to `end`, pulled toward the corner.
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      const c = t * t;
      points.push(
        new THREE.Vector2(
          a * start.x + b * corner.x + c * end.x,
          a * start.y + b * corner.y + c * end.y,
        ),
      );
    }
    points.push(end.clone().addScaledVector(outgoing, guard));
  });

  return points;
}
