import * as THREE from 'three';
import { tileableFbm, hash2, clamp } from './noise.js';

/**
 * Procedural, tileable black volcanic rock.
 * Albedo is deliberately restrained (dark basalt with warm mineral streaks); the shape reads
 * through silhouette, bump and grazing rim light rather than a bright grey marble look.
 */
export function makeRockTextures(size = 640) {
  const colorData = new Uint8Array(size * size * 4);
  const bumpData = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const i = (y * size + x) * 4;

      const broad = tileableFbm(u, v, 3, 5, 11, 0.56);
      const medium = tileableFbm(u, v, 7, 4, 29, 0.52);
      const fine = tileableFbm(u, v, 21, 3, 43, 0.5);
      const grain = hash2(x, y, 5) - 0.5;

      const micro = tileableFbm(u, v, 46, 2, 83, 0.52);

      // Basaltic glassy matrix with fine crystalline mottling. No sinusoidal wood-grain stripes,
      // no bright cellular seams. Only sparse dark fracture hairlines.
      const crackN = 1 - Math.abs(fine * 2 - 1);
      const hairline = Math.pow(clamp(crackN), 19);
      const crackN2 = 1 - Math.abs(medium * 2 - 1);
      const fracture = Math.pow(clamp(crackN2), 21);
      const pit = Math.pow(clamp(1 - Math.abs(micro * 2 - 1)), 8);

      // sRGB-ish albedo: very dark warm charcoal, range roughly 28–96 / 255
      let l = 0.105 + 0.07 * broad + 0.058 * medium + 0.042 * fine + 0.042 * micro + 0.025 * grain;
      l -= hairline * 0.07 + fracture * 0.052 + pit * 0.022;
      // sparse pale mineral flecks, small and low contrast
      const fleck = Math.pow(clamp((micro - 0.64) / 0.36), 3.0) * Math.max(0, fine - 0.48) * 0.42;
      l += fleck;
      l = clamp(l, 0.03, 0.7);

      const warm = 0.024 * broad + 0.012 * medium + fleck * 0.12;
      const cr = clamp(l * 1.075 + warm, 0, 1);
      const cg = clamp(l * 1.005 + warm * 0.5, 0, 1);
      const cb = clamp(l * 0.9 + warm * 0.16, 0, 1);

      colorData[i] = Math.round(cr * 255);
      colorData[i + 1] = Math.round(cg * 255);
      colorData[i + 2] = Math.round(cb * 255);
      colorData[i + 3] = 255;

      let h = 0.47 + (broad - 0.5) * 0.2 + (medium - 0.5) * 0.17 + (fine - 0.5) * 0.13 + (micro - 0.5) * 0.16 + grain * 0.14;
      h -= hairline * 0.15 + fracture * 0.09 + pit * 0.055 - fleck * 0.35;
      h = clamp(h, 0, 1);
      const hb = Math.round(h * 255);
      bumpData[i] = hb;
      bumpData[i + 1] = hb;
      bumpData[i + 2] = hb;
      bumpData[i + 3] = 255;
    }
  }

  const map = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 1);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;

  const bumpMap = new THREE.DataTexture(bumpData, size, size, THREE.RGBAFormat);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(1, 1);
  bumpMap.magFilter = THREE.LinearFilter;
  bumpMap.minFilter = THREE.LinearMipmapLinearFilter;
  bumpMap.generateMipmaps = true;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/** Small tileable roughness variation for sand — monochrome/warm with fine grain. */
export function makeSandTextures(size = 512) {
  const colorData = new Uint8Array(size * size * 4);
  const bumpData = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const i = (y * size + x) * 4;
      const broad = tileableFbm(u, v, 3, 3, 71, 0.52);
      const medium = tileableFbm(u, v, 11, 2, 93, 0.5);
      const fine = tileableFbm(u, v, 34, 2, 117, 0.5);
      const micro = hash2(x, y, 9) - 0.5;

      // Two warped wind-ripple trains + a slow envelope: fine aeolian sand, not coarse stripes.
      const warp = broad * 1.8 + medium * 0.85;
      const train1 = Math.sin((v * 32 + u * 4.2 + warp * 1.8) * Math.PI * 2) * 0.5 + 0.5;
      const train2 = Math.sin((v * 21 - u * 6.4 + warp * 1.25 + 0.7) * Math.PI * 2) * 0.5 + 0.5;
      const envelope = 0.5 + 0.5 * Math.sin((u * 5 + v * 2.3 + broad * 2.4) * Math.PI * 2);
      const ripples = (train1 * 0.62 + train2 * 0.38 - 0.5) * (0.35 + 0.65 * envelope);

      const val = clamp(0.855 + (broad - 0.5) * 0.085 + (medium - 0.5) * 0.045 + ripples * 0.043 + (fine - 0.5) * 0.06 + micro * 0.07, 0, 1);
      colorData[i] = Math.round(clamp(val * 1.012, 0, 1) * 255);
      colorData[i + 1] = Math.round(clamp(val * 0.997, 0, 1) * 255);
      colorData[i + 2] = Math.round(clamp(val * 0.967, 0, 1) * 255);
      colorData[i + 3] = 255;

      const h = clamp(0.5 + (broad - 0.5) * 0.16 + (medium - 0.5) * 0.09 + ripples * 0.17 + (fine - 0.5) * 0.09 + micro * 0.075, 0, 1);
      const hb = Math.round(h * 255);
      bumpData[i] = hb;
      bumpData[i + 1] = hb;
      bumpData[i + 2] = hb;
      bumpData[i + 3] = 255;
    }
  }

  const make = (data, colorSpace) => {
    const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    tex.colorSpace = colorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(30, 30);
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    map: make(colorData, THREE.SRGBColorSpace),
    bumpMap: make(bumpData, THREE.NoColorSpace),
  };
}
