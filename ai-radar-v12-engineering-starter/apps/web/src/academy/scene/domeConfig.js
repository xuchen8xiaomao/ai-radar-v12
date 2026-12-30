/** 沙丘AI学院场景 —— 几何与相机常量。标注文案在 ../academy-content.ts 中维护。 */
export const DOME = {
  radius: 14.0,
  thickness: 0.86,
  baseY: 0.0,
  // long lens window at the front (+Z). Angles in radians.
  elevationCenter: 0.245,
  elevationHalfHeight: 0.13,
  azimuthHalfWidth: 0.70,
  // >2 turns the classic pointed ellipse/lens into a flat, rounded-ended superellipse window
  windowSquareness: 3.4,
  // warm directional modelling light (sky glow remains in sunDirection); slightly more frontal so dune swells read
  lightDirection: [-0.62, 0.42, 0.31],
  sunDirection: [-0.756, 0.139, -0.64],
  terrainSize: 340,
  terrainSegments: 208,
};

/** Minimum vertical gap between the exterior review camera and the sampled sand surface. */
export const ORBIT_CLEARANCE = 3.0;

/**
 * Both views are interactive review cameras: drag to orbit, wheel to zoom, around the view's target.
 * exterior additionally has the hard sand-height guard below; interior is constrained inside the dome.
 */
export const DOME_CAMERA = {
  exterior: {
    position: [23.0, 5.4, 41.0],
    target: [0.0, 5.35, -1.6],
    fov: 41,
    orbit: { minDistance: 22, maxDistance: 78, minPolarAngle: 0.22, maxPolarAngle: Math.PI / 2 - 0.035, rotateSpeed: 0.62, zoomSpeed: 0.72 },
  },
  interior: {
    // Centred behind the table, a little higher and wider so all five ring desks are visible at once.
    position: [0.2, 4.7, -5.95],
    target: [0.1, 2.2, -0.2],
    fov: 64,
    orbit: { minDistance: 3.6, maxDistance: 6.35, minPolarAngle: 0.55, maxPolarAngle: Math.PI / 2 - 0.06, rotateSpeed: 0.48, zoomSpeed: 0.62 },
  },
};

