import React, { useMemo } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { DOME } from './domeConfig.js';
import { fbm } from './noise.js';
import { makeRockTextures } from './rockTextures.js';

const HALF_PI = Math.PI / 2;

function directionAt(azimuth, elevation) {
  const ce = Math.cos(elevation);
  return [Math.sin(azimuth) * ce, Math.sin(elevation), Math.cos(azimuth) * ce];
}

/**
 * Superellipse aperture: flat, long proportions with rounded shoulders and blunt ends.
 * n=2 would be an ellipse with pointed ends; n>2 squares it off into a soft-cornered slot.
 */
function halfWindowHeight(azimuth) {
  const t = Math.min(1, Math.abs(azimuth) / DOME.azimuthHalfWidth);
  if (t >= 1) return 0;
  const n = DOME.windowSquareness;
  return DOME.elevationHalfHeight * Math.pow(Math.max(0, 1 - Math.pow(t, n)), 1 / n);
}

function outerPoint(a, e) {
  const [x, y, z] = directionAt(a, e);
  // Low + mid + small high-frequency lumps: hand-hewn black rock, still a complete hemisphere.
  const b1 = fbm(x * 1.35 + 13.1, z * 1.35 + y * 1.8 - 4.2, 3, 41, 0.5);
  const b2 = fbm(x * 3.0 + z * 1.1 + 1.7, y * 3.6 + 8.2, 2, 77, 0.5);
  // Smooth, hand-polished stone shell: only a gentle low-frequency undulation remains in the mesh.
  // Fine mineral variation is supplied by the material/bump map, not by dents in the silhouette.
  const disp = ((b1 - 0.5) * 0.24 + (b2 - 0.5) * 0.055) * (0.62 + 0.38 * Math.sin(Math.min(Math.PI / 2, e * 2.4)));
  const r = DOME.radius + disp;
  return [x * r, y * r, z * r];
}

function innerPoint(a, e) {
  const [x, y, z] = directionAt(a, e);
  const b = fbm(x * 2.1 + 7.2, z * 2.1 + y * 2.7, 3, 23, 0.5);
  const r = DOME.radius - DOME.thickness + (b - 0.5) * 0.18;
  return [x * r, y * r, z * r];
}

/** Regular full hemisphere grid. Window removal happens in the shader, so there are zero fan/twist artifacts. */
function makeHemispherePatch(pointFn, cols, rows) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let j = 0; j <= cols; j++) {
    const a = -Math.PI + (j / cols) * Math.PI * 2;
    for (let k = 0; k <= rows; k++) {
      const e = (k / rows) * HALF_PI;
      const [x, y, z] = pointFn(a, e);
      positions.push(x, y, z);
      uvs.push((a + Math.PI) / (Math.PI * 2), 1 - e / HALF_PI);
    }
  }
  const stride = rows + 1;
  for (let j = 0; j < cols; j++) {
    for (let k = 0; k < rows; k++) {
      const a = j * stride + k;
      const b = (j + 1) * stride + k;
      const c = j * stride + k + 1;
      const d = (j + 1) * stride + k + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Thick cut edge around the opening: joins the outer displaced surface to the clean inner surface. */
function makeRevealPatch(cols, edge) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const { elevationCenter: e0 } = DOME;
  cols.forEach((a, j) => {
    const h = halfWindowHeight(a);
    const e = edge === 'low' ? e0 - h : e0 + h;
    positions.push(...outerPoint(a, e), ...innerPoint(a, e));
    const u = j / Math.max(1, cols.length - 1);
    uvs.push(u * 8, 0, u * 8, 0.25);
  });
  for (let j = 0; j < cols.length - 1; j++) {
    const o0 = j * 2;
    const i0 = o0 + 1;
    const o1 = (j + 1) * 2;
    const i1 = o1 + 1;
    indices.push(o0, o1, i0, o1, i1, i0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildDomeGeometry() {
  const outer = makeHemispherePatch(outerPoint, 224, 68);
  const inner = makeHemispherePatch(innerPoint, 192, 52);

  const n = 132;
  const openCols = [];
  for (let i = 0; i <= n; i++) openCols.push(-DOME.azimuthHalfWidth + (i / n) * 2 * DOME.azimuthHalfWidth);
  const reveal = mergeGeometries([makeRevealPatch(openCols, 'low'), makeRevealPatch(openCols, 'high')], false);
  outer.computeBoundingSphere();
  inner.computeBoundingSphere();
  reveal.computeBoundingSphere();
  return { outer, inner, reveal };
}

const WINDOW_CLIP_GLSL = [
  'float domeAzimuth = (vMapUv.x * 6.28318530718 - 3.14159265359);',
  'float domeElevation = (1.0 - vMapUv.y) * 1.57079632679;',
  `float domeRel = clamp(abs(domeAzimuth) / ${DOME.azimuthHalfWidth.toFixed(5)}, 0.0, 1.0);`,
  `float domeHalf = ${DOME.elevationHalfHeight.toFixed(5)} * pow(max(1.0 - pow(domeRel, ${DOME.windowSquareness.toFixed(5)}), 0.0), ${(1 / DOME.windowSquareness).toFixed(6)});`,
  `if (abs(domeAzimuth) < ${DOME.azimuthHalfWidth.toFixed(5)} && abs(domeElevation - ${DOME.elevationCenter.toFixed(5)}) < domeHalf) discard;`,
  '',
].join('\n');

function enableWindowOpening(material, key) {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', `void main() {\n${WINDOW_CLIP_GLSL}`);
  };
  material.customProgramCacheKey = () => key;
  return material;
}

/**
 * Complete black-rock hemisphere with a smooth lens-shaped front window.
 * Outer and inner surfaces are analytic regular grids; the shader discards the aperture.
 * Actual thickness is supplied by the reveal mesh; outer shell is culled from inside views.
 */
export default function DomeArchitecture() {
  const geometries = useMemo(() => buildDomeGeometry(), []);
  const textures = useMemo(() => makeRockTextures(), []);

  const outerMaterial = useMemo(() => enableWindowOpening(new THREE.MeshStandardMaterial({
    map: textures.map,
    bumpMap: textures.bumpMap,
    bumpScale: 0.095,
    roughness: 0.52,
    metalness: 0.08,
    color: '#c7cecb',
    side: THREE.FrontSide,
    flatShading: false,
  }), 'dome-outer-window-smooth-v4'), [textures]);

  const innerMaterial = useMemo(() => enableWindowOpening(new THREE.MeshStandardMaterial({
    map: textures.map,
    roughness: 0.95,
    metalness: 0.0,
    color: '#8f9391',
    side: THREE.BackSide,
  }), 'dome-inner-window-v3'), [textures]);

  const revealMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: textures.map,
    roughness: 0.93,
    metalness: 0.02,
    color: '#a6a19b',
    side: THREE.DoubleSide,
  }), [textures]);

  return (
    <group name="black-rock-hemisphere-dome">
      <mesh geometry={geometries.outer} material={outerMaterial} position={[0, DOME.baseY, 0]} castShadow receiveShadow />
      <mesh geometry={geometries.inner} material={innerMaterial} position={[0, DOME.baseY, 0]} />
      <mesh geometry={geometries.reveal} material={revealMaterial} position={[0, DOME.baseY, 0]} receiveShadow />
    </group>
  );
}
