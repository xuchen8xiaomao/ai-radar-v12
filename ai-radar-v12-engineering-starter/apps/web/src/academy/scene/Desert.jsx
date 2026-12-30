import React, { useMemo } from 'react';
import * as THREE from 'three';
import { DOME } from './domeConfig.js';
import { makeSandTextures } from './rockTextures.js';
import { fbm, smoothstep, clamp } from './noise.js';
import { sandHeight } from './sandField.js';

const INNER_KEEP_OUT = DOME.radius - DOME.thickness - 0.06;

function buildTerrainGeometry() {
  const size = DOME.terrainSize;
  const seg = DOME.terrainSegments;
  const positions = new Float32Array((seg + 1) * (seg + 1) * 3);
  const uvs = new Float32Array((seg + 1) * (seg + 1) * 2);
  const colors = new Float32Array((seg + 1) * (seg + 1) * 3);
  const indices = new Uint32Array(seg * seg * 6);

  const low = new THREE.Color('#80614f');
  const mid = new THREE.Color('#b08a69');
  const high = new THREE.Color('#d6b28a');
  const crest = new THREE.Color('#efd4ab');
  const tmp = new THREE.Color();
  const tmp2 = new THREE.Color();

  const stride = seg + 1;
  const heights = new Float32Array(stride * stride);
  let p = 0;
  let uv = 0;
  for (let iz = 0; iz <= seg; iz++) {
    const z = (iz / seg - 0.5) * size;
    for (let ix = 0; ix <= seg; ix++) {
      const x = (ix / seg - 0.5) * size;
      const h = sandHeight(x, z);
      heights[iz * stride + ix] = h;
      positions[p++] = x;
      positions[p++] = h;
      positions[p++] = z;
      uvs[uv++] = ix / seg;
      uvs[uv++] = iz / seg;
    }
  }

  // Vertex tint follows real dune curvature: crests catch a little more warm ivory light,
  // troughs fall a touch darker. This soft AO makes gentle swells readable from every angle.
  let c = 0;
  for (let iz = 0; iz <= seg; iz++) {
    const z = (iz / seg - 0.5) * size;
    for (let ix = 0; ix <= seg; ix++) {
      const x = (ix / seg - 0.5) * size;
      const idx = iz * stride + ix;
      const h = heights[idx];
      const hL = heights[iz * stride + Math.max(0, ix - 2)];
      const hR = heights[iz * stride + Math.min(seg, ix + 2)];
      const hD = heights[Math.max(0, iz - 2) * stride + ix];
      const hU = heights[Math.min(seg, iz + 2) * stride + ix];
      const curvature = (hL + hR + hD + hU - 4 * h) / 4;
      const convex = clamp(-curvature * 1.65, -1, 1);

      const hN = smoothstep(-12.0, 10.5, h);
      tmp.copy(low).lerp(mid, smoothstep(0.01, 0.46, hN));
      tmp.lerp(high, smoothstep(0.36, 0.9, hN));
      const fineTone = fbm(x * 0.13 + 9.1, z * 0.13 + 3.7, 2, 51, 0.5) - 0.5;
      const broadTone = fbm(x * 0.035 - 6, z * 0.035 + 11, 3, 63, 0.5) - 0.5;
      tmp.lerp(crest, clamp(0.075 + fineTone * 0.06 + broadTone * 0.08, 0, 0.24));
      if (convex > 0) tmp.lerp(crest, convex * 0.28);
      else tmp.multiplyScalar(1 + convex * 0.13);
      tmp2.copy(tmp).offsetHSL(broadTone * 0.018, -0.035 + broadTone * 0.06, broadTone * 0.05 + fineTone * 0.018);
      colors[c++] = tmp2.r;
      colors[c++] = tmp2.g;
      colors[c++] = tmp2.b;
    }
  }

  let k = 0;
  for (let iz = 0; iz < seg; iz++) {
    for (let ix = 0; ix < seg; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const cc = a + stride;
      const d = cc + 1;
      indices[k++] = a;
      indices[k++] = cc;
      indices[k++] = b;
      indices[k++] = b;
      indices[k++] = cc;
      indices[k++] = d;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function makeTerrainMaterial(sandTextures) {
  const material = new THREE.MeshStandardMaterial({
    map: sandTextures.map,
    bumpMap: sandTextures.bumpMap,
    bumpScale: 0.11,
    vertexColors: true,
    roughness: 0.925,
    metalness: 0.0,
    color: '#fffaf2',
  });
  // Keep the natural fields intact, but hide any sand fragment that falls inside the inner dome
  // cavity (where it would otherwise poke up through the interior floor on the buried rear side).
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTerrainWorld;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTerrainWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTerrainWorld;')
      .replace('void main() {', `void main() {\nif (length(vTerrainWorld) < ${INNER_KEEP_OUT.toFixed(3)}) discard;`);
  };
  material.customProgramCacheKey = () => 'sandscope-terrain-cavity-v21';
  return material;
}

function SkyDome() {
  const material = useMemo(() => new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    uniforms: {
      uSunDir: { value: new THREE.Vector3(...DOME.sunDirection).normalize() },
      uZenith: { value: new THREE.Vector3(0.085, 0.155, 0.225) },
      uMid: { value: new THREE.Vector3(0.34, 0.42, 0.46) },
      uHorizon: { value: new THREE.Vector3(0.94, 0.69, 0.455) },
      uSunCol: { value: new THREE.Vector3(1.0, 0.84, 0.59) },
      uGround: { value: new THREE.Vector3(0.27, 0.18, 0.125) },
    },
    vertexShader: [
      'varying vec3 vDir;',
      'void main(){',
      '  vDir = normalize(position);',
      '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
      '  gl_Position = projectionMatrix * mv;',
      '}',
    ].join('\n'),
    fragmentShader: [
      'uniform vec3 uSunDir; uniform vec3 uZenith; uniform vec3 uMid; uniform vec3 uHorizon; uniform vec3 uSunCol; uniform vec3 uGround;',
      'varying vec3 vDir;',
      'void main(){',
      '  vec3 d = normalize(vDir);',
      '  float h = clamp(d.y, -1.0, 1.0);',
      '  float t1 = smoothstep(-0.012, 0.095, h);',
      '  vec3 col = mix(uHorizon, uMid, t1);',
      '  float t2 = smoothstep(0.06, 0.5, h);',
      '  col = mix(col, uZenith, t2);',
      '  float sd = max(dot(d, normalize(uSunDir)), 0.0);',
      '  col += uSunCol * (pow(sd, 5.0) * 0.17 + pow(sd, 26.0) * 0.25 + pow(sd, 160.0) * 0.65);',
      '  float disc = smoothstep(0.999855, 0.999935, sd);',
      '  col = mix(col, vec3(1.0, 0.955, 0.84), disc);',
      '  col += uSunCol * disc * 0.35;',
      '  float haze = exp(-abs(h - max(uSunDir.y, 0.02)) * 18.0);',
      '  col = mix(col, uHorizon, haze * 0.15);',
      '  if (h < -0.015) { col = mix(col, uGround, smoothstep(-0.015, -0.16, h)); }',
      '  gl_FragColor = vec4(col, 1.0);',
      '}',
    ].join('\n'),
  }), []);
  return (
    <mesh material={material} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[460, 48, 28]} />
    </mesh>
  );
}

export default function Desert() {
  const terrainGeo = useMemo(() => buildTerrainGeometry(), []);
  const sandTextures = useMemo(() => makeSandTextures(), []);
  const sandMaterial = useMemo(() => makeTerrainMaterial(sandTextures), [sandTextures]);

  return (
    <group name="desert-environment">
      <SkyDome />
      <mesh geometry={terrainGeo} material={sandMaterial} receiveShadow frustumCulled={false} />
    </group>
  );
}
