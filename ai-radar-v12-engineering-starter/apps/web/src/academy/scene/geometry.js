import * as THREE from 'three';

/** Extrude an X/Z footprint upward along world Y. */
export function extrudeXZ(points, depth, { bevel = 0, bevelSegments = 3 } = {}) {
  const shape = new THREE.Shape();
  points.forEach(([x, z], i) => {
    const sy = -z;
    if (i === 0) shape.moveTo(x, sy);
    else shape.lineTo(x, sy);
  });
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    curveSegments: 1,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Extrude a 2D X/Y profile along local Z, centred on Z=0.
 * Used for slanted brutalist wall fins.
 */
export function extrudeProfileXY(points, depth, { bevel = 0 } = {}) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    curveSegments: 1,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

/** A softly rounded rectangular loop in the X/Z plane, centred at x/z. */
export function makeRoundedRectLoop(cx, cz, w, d, r, segmentsPerCorner = 8) {
  const pts = [];
  const corners = [
    [cx + w / 2 - r, cz + d / 2 - r, 0],
    [cx - w / 2 + r, cz + d / 2 - r, Math.PI / 2],
    [cx - w / 2 + r, cz - d / 2 + r, Math.PI],
    [cx + w / 2 - r, cz - d / 2 + r, Math.PI * 1.5],
  ];
  for (const [x, z, start] of corners) {
    for (let i = 0; i <= segmentsPerCorner; i++) {
      const a = start + (i / segmentsPerCorner) * (Math.PI / 2);
      pts.push([x + Math.cos(a) * r, z + Math.sin(a) * r]);
    }
  }
  return pts;
}

/** A segmented rounded-rectangle frame as four flat strips; returns geometries in X/Z for a given Y. */
export function makePlanStripBetween(x1, z1, x2, z2, width, y = 0.002) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const geo = new THREE.BoxGeometry(len, 0.004, width);
  geo.rotateY(-Math.atan2(dz, dx));
  geo.translate((x1 + x2) / 2, y, (z1 + z2) / 2);
  return geo;
}
