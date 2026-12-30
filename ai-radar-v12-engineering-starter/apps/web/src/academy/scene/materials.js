import * as THREE from 'three';
import { createContext, useContext } from 'react';

/**
 * M01 is deliberately monochrome. Only two optional "review" palettes exist:
 *  - white: architectural clay model, the default
 *  - zones: the same geometry with desaturated tints for architecture / furniture / core / people
 * Final basalt / brass / sand materials belong to M02, not here.
 */
export const PALETTES = {
  white: {
    wall: '#c8c2b4',
    wallAlt: '#aeb0a6',
    wallCap: '#858f89',
    floor: '#34423d',
    floorPath: '#202c28',
    dais: '#43524b',
    daisInlay: '#8b9489',
    plinth: '#17211e',
    underlay: '#222e29',
    furniture: '#929b92',
    furnitureLight: '#d1cbbd',
    furnitureMid: '#727e77',
    furnitureDark: '#35423d',
    metal: '#7b8982',
    metalDark: '#2d3935',
    mannequin: '#b8b1a1',
    mannequinHead: '#c8c0ae',
    paper: '#e4dccb',
    glass: '#d5e3dd',
    screenFrame: '#303d39',
    emissiveCool: '#b4d5d2',
    emissiveWarm: '#ffdca5',
  },
  zones: {
    wall: '#b8b4aa',
    wallAlt: '#8ea9a4',
    wallCap: '#5d7d75',
    floor: '#425954',
    floorPath: '#a28562',
    dais: '#536d66',
    daisInlay: '#e2ba83',
    plinth: '#15201d',
    underlay: '#1f2b27',
    furniture: '#6b9b96',
    furnitureLight: '#b6c8be',
    furnitureMid: '#2e706d',
    furnitureDark: '#1e3d3a',
    metal: '#c39a6a',
    metalDark: '#6e4f36',
    mannequin: '#d98f88',
    mannequinHead: '#eea99f',
    paper: '#f0d9b1',
    glass: '#b9d9d2',
    screenFrame: '#28423f',
    emissiveCool: '#9fd1d6',
    emissiveWarm: '#ffd59b',
  },
};

function std(color, roughness = 0.82, metalness = 0.02, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

export function createMaterials(zoneMode = false) {
  const c = zoneMode ? PALETTES.zones : PALETTES.white;
  return {
    zoneMode,
    wall: std(c.wall, 0.9, 0.015),
    wallAlt: std(c.wallAlt, 0.88, 0.02),
    wallCap: std(c.wallCap, 0.7, 0.12),
    floor: std(c.floor, 0.78, 0.04),
    floorPath: std(c.floorPath, 0.62, 0.08),
    dais: std(c.dais, 0.72, 0.04),
    daisInlay: std(c.daisInlay, 0.5, 0.32),
    plinth: std(c.plinth, 0.58, 0.16),
    underlay: std(c.underlay, 0.7, 0.08),
    furniture: std(c.furniture, 0.72, 0.06),
    furnitureLight: std(c.furnitureLight, 0.8, 0.02),
    furnitureMid: std(c.furnitureMid, 0.67, 0.08),
    furnitureDark: std(c.furnitureDark, 0.62, 0.14),
    metal: std(c.metal, 0.42, 0.48),
    metalDark: std(c.metalDark, 0.5, 0.38),
    mannequin: std(c.mannequin, 0.96, 0.0),
    mannequinHead: std(c.mannequinHead, 0.94, 0.0),
    paper: std(c.paper, 0.92, 0.0, { side: THREE.DoubleSide }),
    glass: new THREE.MeshPhysicalMaterial({
      color: c.glass,
      roughness: 0.08,
      metalness: 0,
      transparent: true,
      opacity: 0.2,
      clearcoat: 0.8,
      clearcoatRoughness: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    vialGlass: new THREE.MeshPhysicalMaterial({
      color: c.glass,
      roughness: 0.06,
      metalness: 0,
      transparent: true,
      opacity: 0.28,
      clearcoat: 0.9,
      clearcoatRoughness: 0.06,
      depthWrite: false,
    }),
    screenFrame: std(c.screenFrame, 0.46, 0.32),
    emissiveCool: std(c.emissiveCool, 0.4, 0.05, {
      emissive: new THREE.Color(c.emissiveCool),
      emissiveIntensity: 1.1,
    }),
    emissiveCoolSoft: std('#c6d5d1', 0.34, 0.15, {
      emissive: new THREE.Color('#b7d5d0'),
      emissiveIntensity: 0.38,
    }),
    emissiveWarm: std('#e8cfae', 0.42, 0.1, {
      emissive: new THREE.Color(c.emissiveWarm),
      emissiveIntensity: 0.85,
    }),
    darkRecess: new THREE.MeshStandardMaterial({ color: '#0b1311', roughness: 0.93, metalness: 0.02 }),
  };
}

export const MaterialsContext = createContext(null);
export function useMaterials() {
  const ctx = useContext(MaterialsContext);
  if (!ctx) throw new Error('MaterialsContext missing');
  return ctx;
}
