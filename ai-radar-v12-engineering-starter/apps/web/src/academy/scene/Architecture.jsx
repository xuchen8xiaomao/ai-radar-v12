import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useMaterials } from './materials.js';
import { extrudeXZ, extrudeProfileXY } from './geometry.js';
import { BASE_POLYGON, DESKS, FLOOR_POLYGON, FLOOR_Y, ROOM } from './layout.js';
import { makeScreenTexture, makeVistaTexture } from './canvasTextures.js';

export default function Architecture() {
  const m = useMaterials();

  const baseGeo = useMemo(() => extrudeXZ(BASE_POLYGON, 0.4, { bevel: 0.08, bevelSegments: 4 }), []);
  const floorGeo = useMemo(() => extrudeXZ(FLOOR_POLYGON, FLOOR_Y), []);

  return (
    <group name="architecture">
      {/* model tray + inset floor */}
      <mesh geometry={baseGeo} position={[0, -0.48, 0]} material={m.plinth} castShadow receiveShadow />
      <mesh geometry={floorGeo} position={[0, 0, 0]} material={m.floor} receiveShadow />
      <mesh position={[-0.25, -0.575, 0.15]} rotation={[-Math.PI / 2, 0, 0]} material={m.underlay} receiveShadow>
        <planeGeometry args={[21.9, 16.2]} />
      </mesh>

      <BackWall />
      <LeftWall />
      <RightStub />
      <ChamferWindowWall />
      <ObservationWall />
      <DaisAndFloorInlays />
    </group>
  );
}

function BackWall() {
  const m = useMaterials();
  const H = ROOM.wallHeight;
  const T = ROOM.wallThickness;
  const zc = ROOM.backZ - T / 2;
  // Screen opening: x [-8.45, 1.85], y [1.5, 4.02]
  const ox1 = -8.45;
  const ox2 = 1.85;
  const oy1 = 1.5;
  const oy2 = 4.02;
  const xStart = ROOM.leftX;
  const xEnd = ROOM.chamferStart[0];

  return (
    <group name="back-wall">
      {/* solid pieces around the observation-wall niche (real recess, not a painted rectangle) */}
      <mesh position={[(xStart + ox1) / 2, H / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[ox1 - xStart, H, T]} />
      </mesh>
      <mesh position={[(ox2 + xEnd) / 2, H / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[xEnd - ox2, H, T]} />
      </mesh>
      <mesh position={[(ox1 + ox2) / 2, oy1 / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[ox2 - ox1, oy1, T]} />
      </mesh>
      <mesh position={[(ox1 + ox2) / 2, (oy2 + H) / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[ox2 - ox1, H - oy2, T]} />
      </mesh>

      {/* shadow ledge high above the screens */}
      <RoundedBox args={[15.2, 0.2, 0.62]} radius={0.045} smoothness={3} position={[-2.0, H + 0.035, zc + 0.03]} material={m.wallCap} castShadow receiveShadow />

      {/* heavy vertical fins on the right pier: desert brutalism, kept as pure massing */}
      {[2.52, 3.34, 4.16].map((x, i) => (
        <RoundedBox
          key={x}
          args={[0.23, i === 1 ? 4.04 : 3.86, 0.25]}
          radius={0.055}
          smoothness={3}
          position={[x, i === 1 ? 2.64 : 2.58, ROOM.backZ + 0.125]}
          material={i === 1 ? m.wallAlt : m.wallAlt}
          castShadow
          receiveShadow
        />
      ))}
      {/* a single shutter-like fin on the narrow left pier */}
      <RoundedBox args={[0.2, 3.78, 0.23]} radius={0.05} smoothness={3} position={[-9.02, 2.52, ROOM.backZ + 0.115]} material={m.wallAlt} castShadow receiveShadow />

      {/* stepped skirting, gives the screen wall a grounded stone base */}
      <RoundedBox args={[15.08, 0.26, 0.11]} radius={0.04} smoothness={3} position={[-2.0, 0.15, ROOM.backZ + 0.04]} material={m.wallAlt} castShadow receiveShadow />
    </group>
  );
}

function LeftWall() {
  const m = useMaterials();
  const H = ROOM.wallHeight;
  const T = ROOM.wallThickness;
  const length = ROOM.frontZ - ROOM.backZ;
  const zc = (ROOM.frontZ + ROOM.backZ) / 2;
  const xc = ROOM.leftX - T / 2;

  // slanted buttresses. Each profile narrows as it rises, catching the window light.
  const profiles = useMemo(() => [
    [[-9.54, 0.0], [-9.0, 0.0], [-9.23, H], [-9.54, H]],
    [[-9.54, 0.0], [-9.035, 0.0], [-9.24, H], [-9.54, H]],
  ], [H]);

  const buttressZ = [-5.42, -0.08, 1.38, 5.86];
  return (
    <group name="left-wall">
      <mesh position={[xc, H / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[T, H, length]} />
      </mesh>
      <RoundedBox args={[0.66, 0.21, length + 0.12]} radius={0.045} smoothness={3} position={[xc, H + 0.035, zc + 0.02]} material={m.wallCap} castShadow receiveShadow />
      {buttressZ.map((z, i) => (
        <mesh key={z} geometry={extrudeProfileXY(profiles[i % 2], 0.34, { bevel: 0.034 })} position={[0, 0.0, z]} material={m.wallAlt} castShadow receiveShadow />
      ))}
      {/* deep shadow gap at the foot of the wall */}
      <RoundedBox args={[0.11, 0.25, length - 0.42]} radius={0.04} smoothness={3} position={[ROOM.leftX + 0.05, 0.15, zc]} material={m.wallAlt} castShadow receiveShadow />
    </group>
  );
}

function RightStub() {
  const m = useMaterials();
  const T = ROOM.wallThickness;
  const startZ = ROOM.chamferEnd[1];
  const endZ = ROOM.frontZ;
  const length = endZ - startZ;
  const zc = (startZ + endZ) / 2;
  const xc = ROOM.rightX + T / 2;
  const h = 0.98;
  return (
    <group name="right-cut-wall">
      <RoundedBox args={[T, h, length]} radius={0.035} smoothness={3} position={[xc, h / 2, zc]} material={m.wall} castShadow receiveShadow />
      <RoundedBox args={[T + 0.17, 0.135, length + 0.08]} radius={0.04} smoothness={3} position={[xc - 0.015, h + 0.062, zc + 0.02]} material={m.wallCap} castShadow receiveShadow />
      {/* thick cut marker on the exposed end */}
      <mesh position={[xc, h / 2, endZ + 0.012]} material={m.wallAlt} castShadow receiveShadow>
        <boxGeometry args={[T * 0.84, h - 0.04, 0.025]} />
      </mesh>
    </group>
  );
}

function ChamferWindowWall() {
  const m = useMaterials();
  const H = ROOM.wallHeight;
  const T = ROOM.wallThickness;
  const L = ROOM.chamferLength;
  const opW = 4.08;
  const opBottom = 0.98;
  const opTop = 4.16;
  const opH = opTop - opBottom;
  const sideW = (L - opW) / 2;
  const midX = (ROOM.chamferStart[0] + ROOM.chamferEnd[0]) / 2;
  const midZ = (ROOM.chamferStart[1] + ROOM.chamferEnd[1]) / 2;
  const zc = -T / 2;
  const vista = useMemo(() => makeVistaTexture(), []);
  const vistaMaterial = useMemo(() => new THREE.MeshBasicMaterial({ map: vista, toneMapped: false, fog: false }), [vista]);

  return (
    <group name="chamfer-window-wall" position={[midX, 0, midZ]} rotation={[0, ROOM.chamferAngle, 0]}>
      {/* wall around a genuine opening */}
      <mesh position={[-L / 2 + sideW / 2, H / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[sideW, H, T]} />
      </mesh>
      <mesh position={[L / 2 - sideW / 2, H / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[sideW, H, T]} />
      </mesh>
      <mesh position={[0, opBottom / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[opW, opBottom, T]} />
      </mesh>
      <mesh position={[0, (opTop + H) / 2, zc]} material={m.wall} castShadow receiveShadow>
        <boxGeometry args={[opW, H - opTop, T]} />
      </mesh>

      {/* coping */}
      <RoundedBox args={[L + 0.15, 0.2, T + 0.18]} radius={0.045} smoothness={3} position={[0, H + 0.045, zc]} material={m.wallCap} castShadow receiveShadow />

      {/* The vista is a flat warm "foam board" cyclorama fitted just behind the aperture.
          It is larger than the opening but smaller than the wall, so it never peeks around the facade. */}
      <mesh position={[0, 2.57, -0.3]} material={vistaMaterial}>
        <planeGeometry args={[4.82, 3.62]} />
      </mesh>

      {/* deep reveal / dark metal frame */}
      <group name="window-frame" position={[0, 0, 0.015]}>
        <RoundedBox args={[0.135, opH + 0.06, 0.17]} radius={0.025} smoothness={3} position={[-opW / 2 + 0.035, (opBottom + opTop) / 2, 0]} material={m.screenFrame} castShadow />
        <RoundedBox args={[0.135, opH + 0.06, 0.17]} radius={0.025} smoothness={3} position={[opW / 2 - 0.035, (opBottom + opTop) / 2, 0]} material={m.screenFrame} castShadow />
        <RoundedBox args={[opW + 0.09, 0.135, 0.17]} radius={0.025} smoothness={3} position={[0, opBottom + 0.035, 0]} material={m.screenFrame} castShadow />
        <RoundedBox args={[opW + 0.09, 0.135, 0.17]} radius={0.025} smoothness={3} position={[0, opTop - 0.035, 0]} material={m.screenFrame} castShadow />
        {/* two slender mullions: a triptych of light, echoing the triptych of screens */}
        {[-opW / 6, opW / 6].map((x) => (
          <mesh key={x} position={[x, (opBottom + opTop) / 2, 0.03]} material={m.metalDark} castShadow>
            <boxGeometry args={[0.068, opH - 0.16, 0.12]} />
          </mesh>
        ))}
        <mesh position={[0, (opBottom + opTop) / 2, -0.035]} material={m.glass} renderOrder={2}>
          <planeGeometry args={[opW - 0.16, opH - 0.16]} />
        </mesh>
      </group>

      {/* projecting sill + hood, generous deep shadows */}
      <RoundedBox args={[opW + 0.44, 0.14, 0.34]} radius={0.035} smoothness={3} position={[0, opBottom - 0.045, 0.095]} material={m.wallAlt} castShadow receiveShadow />
      <RoundedBox args={[opW + 0.4, 0.15, 0.28]} radius={0.035} smoothness={3} position={[0, opTop + 0.09, 0.075]} material={m.wallAlt} castShadow receiveShadow />
    </group>
  );
}

export function ObservationWall() {
  const m = useMaterials();
  const textures = useMemo(() => ({
    signal: makeScreenTexture('signal'),
    relations: makeScreenTexture('relations'),
    brief: makeScreenTexture('brief'),
  }), []);
  const screenMaterials = useMemo(() => ({
    signal: new THREE.MeshBasicMaterial({ map: textures.signal, toneMapped: true }),
    relations: new THREE.MeshBasicMaterial({ map: textures.relations, toneMapped: true }),
    brief: new THREE.MeshBasicMaterial({ map: textures.brief, toneMapped: true }),
  }), [textures]);

  const openingX = [-8.45, 1.85];
  const openingY = [1.5, 4.02];
  const pad = 0.18;
  const gap = 0.1;
  const w = (openingX[1] - openingX[0] - pad * 2 - gap * 2) / 3;
  const h = openingY[1] - openingY[0] - pad * 2;
  const cy = (openingY[0] + openingY[1]) / 2;
  const x1 = openingX[0] + pad + w / 2;
  const screens = [
    { key: 'signal', x: x1, mat: screenMaterials.signal },
    { key: 'relations', x: x1 + w + gap, mat: screenMaterials.relations },
    { key: 'brief', x: x1 + (w + gap) * 2, mat: screenMaterials.brief },
  ];
  const zBezel = -6.795;

  return (
    // The whole triptych is shifted +3.3 m in X so its middle panel sits on the dome/window axis.
    <group name="observation-wall" position={[3.3, 0, 0]}>
      {/* dark backing behind the recessed panels */}
      <mesh position={[(openingX[0] + openingX[1]) / 2, cy, -6.925]} material={m.darkRecess}>
        <boxGeometry args={[openingX[1] - openingX[0] + 0.08, openingY[1] - openingY[0] + 0.08, 0.035]} />
      </mesh>

      {screens.map((s) => (
        <group key={s.key} position={[s.x, cy, zBezel]}>
          <RoundedBox args={[w + 0.12, h + 0.12, 0.13]} radius={0.054} smoothness={4} material={m.screenFrame} castShadow receiveShadow />
          <mesh position={[0, 0, 0.068]} material={s.mat}>
            <planeGeometry args={[w, h]} />
          </mesh>
        </group>
      ))}

      {/* three separate reveal battens make the triptych read as one instrument */}
      {[-8.53, -3.32, -1.57, 1.94].map((x, i) => (
        <RoundedBox key={i} args={[i === 0 || i === 3 ? 0.17 : 0.105, 2.68, 0.2]} radius={0.026} smoothness={3} position={[x, cy, -6.69]} material={m.metalDark} castShadow />
      ))}

      {/* deep stone hood + sill framing the instruments */}
      <RoundedBox args={[10.76, 0.2, 0.47]} radius={0.048} smoothness={3} position={[-3.28, 4.14, -6.35]} material={m.wallAlt} castShadow receiveShadow />
      <RoundedBox args={[10.74, 0.15, 0.38]} radius={0.04} smoothness={3} position={[-3.28, 1.405, -6.38]} material={m.wallCap} castShadow receiveShadow />
      <mesh position={[-3.57, 1.337, -6.26]} material={m.emissiveCoolSoft}>
        <boxGeometry args={[8.9, 0.022, 0.025]} />
      </mesh>
    </group>
  );
}

export function DaisAndFloorInlays() {
  const m = useMaterials();

  const daisGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(3.03, 0.0),
      new THREE.Vector2(3.115, 0.014),
      new THREE.Vector2(3.17, 0.038),
      new THREE.Vector2(3.155, 0.068),
      new THREE.Vector2(3.095, 0.085),
      new THREE.Vector2(0.0, 0.085),
    ];
    return new THREE.LatheGeometry(pts, 128);
  }, []);

  const ticksRef = React.useRef();
  React.useLayoutEffect(() => {
    if (!ticksRef.current) return;
    const dummy = new THREE.Object3D();
    const count = 60;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const major = i % 5 === 0;
      const radius = 3.03;
      dummy.position.set(ROOM.table[0] + Math.cos(a) * radius, FLOOR_Y + 0.0875, ROOM.table[1] + Math.sin(a) * radius);
      dummy.rotation.set(0, -a, 0);
      dummy.scale.set(major ? 1.4 : 0.72, 1, 1);
      dummy.updateMatrix();
      ticksRef.current.setMatrixAt(i, dummy.matrix);
    }
    ticksRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  const paths = useMemo(() => {
    const center = ROOM.table;
    // Five inlaid guide lines radiate from the timeline dais towards the five ring desks.
    const targets = Object.values(DESKS).map((desk) => [desk.position[0], desk.position[2]]);
    return targets.map((target) => {
      const dx = target[0] - center[0];
      const dz = target[1] - center[1];
      const len = Math.hypot(dx, dz);
      const ux = dx / len;
      const uz = dz / len;
      const a = [center[0] + ux * 3.36, center[1] + uz * 3.36];
      const b = [center[0] + ux * 4.95, center[1] + uz * 4.95];
      const geo = new THREE.BoxGeometry(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.006, 0.082);
      geo.rotateY(-Math.atan2(b[1] - a[1], b[0] - a[0]));
      geo.translate((a[0] + b[0]) / 2, FLOOR_Y + 0.005, (a[1] + b[1]) / 2);
      return geo;
    });
  }, []);

  return (
    <group name="dais-and-inlays">
      <mesh geometry={daisGeo} position={[ROOM.table[0], FLOOR_Y, ROOM.table[1]]} material={m.dais} castShadow receiveShadow />
      {/* concentric instrument rings on the dais */}
      {[
        [2.79, 2.83],
        [2.92, 2.942],
        [2.42, 2.444],
      ].map(([ri, ro], i) => (
        <mesh key={i} position={[ROOM.table[0], FLOOR_Y + 0.0868, ROOM.table[1]]} rotation={[-Math.PI / 2, 0, 0]} material={m.daisInlay} receiveShadow>
          <ringGeometry args={[ri, ro, 128]} />
        </mesh>
      ))}
      <instancedMesh ref={ticksRef} args={[null, null, 60]} castShadow>
        <boxGeometry args={[0.008, 0.004, 0.105]} />
        <primitive object={m.daisInlay} attach="material" />
      </instancedMesh>
      {/* thin threshold ring just outside the dais */}
      <mesh position={[ROOM.table[0], FLOOR_Y + 0.006, ROOM.table[1]]} rotation={[-Math.PI / 2, 0, 0]} material={m.floorPath} receiveShadow>
        <ringGeometry args={[3.265, 3.315, 128]} />
      </mesh>
      {paths.map((geo, i) => (
        <mesh key={i} geometry={geo} material={m.floorPath} receiveShadow />
      ))}
    </group>
  );
}
