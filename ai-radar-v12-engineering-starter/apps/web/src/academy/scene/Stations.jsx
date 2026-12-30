import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMaterials } from './materials.js';
import { DESKS, FIGURES, FLOOR_Y, ROOM } from './layout.js';
import {
  makeHoloGlowTexture,
  makeMapTexture,
  makeScreenTexture,
} from './canvasTextures.js';

const PEDESTAL_Y = FLOOR_Y + 0.085;

export default function Stations({ reducedMotion = false }) {
  const m = useMaterials();
  const textures = useMemo(() => ({
    signal: makeScreenTexture('signal'),
    relations: makeScreenTexture('relations'),
    brief: makeScreenTexture('brief'),
  }), []);

  return (
    <group name="stations-and-figures">
      <Holotable reducedMotion={reducedMotion} />
      <FieldDesk textures={textures} />
      <CognitionDesk textures={textures} />
      <VerifyBench textures={textures} />
      <ArchiveNiche />
      <Airlock />
      <ClayFigure variant="watcher" {...FIGURES.watcher} />
      <ClayFigure variant="ecologist" {...FIGURES.ecologist} />
      <ClayFigure variant="mentat" {...FIGURES.mentat} />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                                HOLOTABLE                                   */
/* -------------------------------------------------------------------------- */

export function Holotable({ reducedMotion }) {
  const m = useMaterials();
  const holoRef = useRef();
  const sweepRef = useRef();

  const pedestalGeo = useMemo(() => {
    const pts = [
      [0.0, 0.0],
      [1.57, 0.0],
      [1.71, 0.034],
      [1.6, 0.08],
      [1.08, 0.128],
      [.79, .245],
      [.63, .43],
      [.6, .6],
      [.88, .686],
      [1.52, .75],
      [1.87, .818],
      [1.97, .88],
      [1.9, .94],
      [0.0, .94],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 112);
  }, []);

  const holo = useMemo(() => {
    const loops = [];
    const radii = [0.52, 0.86, 1.18, 1.47, 1.72, 1.87];
    radii.forEach((r, i) => {
      const pts = [];
      const n = 144;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const rr =
          r +
          Math.sin(a * 3 + i * 0.82 + r * 2.1) * (0.045 + i * 0.009) +
          Math.sin(a * 5 - i * 0.57 + r) * 0.025;
        const y =
          0.028 +
          Math.sin(a * 2 + i * 0.76) * 0.022 +
          Math.sin(a * 4 + i * 0.33) * 0.012;
        pts.push(new THREE.Vector3(Math.cos(a) * rr, y, Math.sin(a) * rr));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const opacity = i === radii.length - 1 ? 0.27 : i === 0 ? 0.75 : 0.54 - i * 0.045;
      const mat = new THREE.LineBasicMaterial({
        color: i < 2 ? '#d9f1ec' : '#b9dddd',
        transparent: true,
        opacity,
        depthWrite: false,
      });
      const line = new THREE.LineLoop(geo, mat);
      line.renderOrder = 3;
      loops.push(line);
    });

    const nodes = [
      [-.62, .09, .12, .062],
      [.22, .13, -.77, .078],
      [.91, .075, .02, .06],
      [.5, .11, .76, .052],
      [-.34, .085, .81, .048],
      [-.89, .128, -.48, .044],
    ];
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 2], [0, 3], [1, 5], [1, 3],
    ];
    const edgePts = [];
    for (const [a, b] of edges) {
      edgePts.push(new THREE.Vector3(...nodes[a].slice(0, 3)));
      edgePts.push(new THREE.Vector3(...nodes[b].slice(0, 3)));
    }
    const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePts);
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#cbece5',
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    edgeLines.renderOrder = 4;

    const nodeMat = new THREE.MeshStandardMaterial({
      color: '#e3f7ee',
      emissive: new THREE.Color('#c2f1e2'),
      emissiveIntensity: 2.4,
      roughness: 0.32,
      metalness: 0.0,
    });
    return { loops, nodes, edgeLines, nodeMat };
  }, []);

  const glow = useMemo(() => {
    const tex = makeHoloGlowTexture();
    return new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
  }, []);

  const sweepMat = useMemo(() => new THREE.MeshBasicMaterial({
    color: '#d5f1ea',
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: false,
  }), []);

  useFrame((state) => {
    if (!holoRef.current) return;
    const t = state.clock.elapsedTime;
    if (!reducedMotion) {
      holoRef.current.rotation.y = 0.04 + t * 0.055;
      holoRef.current.position.y = 1.055 + Math.sin(t * 0.62) * 0.012;
      if (sweepRef.current) sweepRef.current.rotation.y = t * 0.24;
    } else {
      holoRef.current.rotation.y = 0.4;
    }
  });

  return (
    <group name="01-holotable" position={[ROOM.table[0], PEDESTAL_Y, ROOM.table[1]]}>
      {/* sculpted pedestal + dark touch disc + satin rim */}
      <mesh geometry={pedestalGeo} material={m.metalDark} castShadow receiveShadow />
      <mesh position={[0, 0.925, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.metal} castShadow receiveShadow>
        <torusGeometry args={[1.985, 0.078, 24, 128]} />
      </mesh>
      <mesh position={[0, 0.944, 0]} material={m.furnitureDark} castShadow receiveShadow>
        <cylinderGeometry args={[1.915, 1.95, 0.085, 128]} />
      </mesh>
      <mesh position={[0, 0.991, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.daisInlay} castShadow>
        <torusGeometry args={[1.84, 0.012, 10, 128]} />
      </mesh>
      <mesh position={[0, 0.993, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.emissiveCool} castShadow>
        <torusGeometry args={[1.68, 0.017, 12, 128]} />
      </mesh>
      {/* four tiny physical keys on the rim (tactility, scale cue) */}
      {[-1.45, 1.45].map((x) => (
        <React.Fragment key={x}>
          <RoundedBox args={[0.12, 0.04, 0.075]} radius={0.016} smoothness={3} position={[x, 1.0, 0.0]} material={m.metal} castShadow />
          <RoundedBox args={[0.075, 0.04, 0.12]} radius={0.016} smoothness={3} position={[0.0, 1.0, x]} material={m.metal} castShadow />
        </React.Fragment>
      ))}
      <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]} material={m.emissiveCoolSoft}>
        <torusGeometry args={[1.22, 0.012, 8, 96]} />
      </mesh>

      {/* projection: additive pool + topographic loops + glowing nodes */}
      <mesh position={[0, 1.001, 0]} rotation={[-Math.PI / 2, 0, 0]} material={glow}>
        <circleGeometry args={[1.83, 96]} />
      </mesh>
      <group ref={holoRef} position={[0, 1.055, 0]}>
        {holo.loops.map((line, i) => (
          <primitive key={i} object={line} />
        ))}
        <primitive object={holo.edgeLines} />
        {holo.nodes.map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} material={holo.nodeMat}>
            <sphereGeometry args={[r, 18, 14]} />
          </mesh>
        ))}
        <mesh position={[0, 0.022, 0]} rotation={[-Math.PI / 2, 0, 0]} material={sweepMat}>
          <ringGeometry args={[1.77, 1.845, 96, 1, 0.2, 1.35]} />
        </mesh>
      </group>
      <group ref={sweepRef} position={[0, 1.08, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} material={new THREE.MeshBasicMaterial({ color: '#e1f5ef', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })}>
          <ringGeometry args={[1.92, 1.93, 128, 1, 0.5, 0.55]} />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                            MONITORS & SMALL PROPS                           */
/* -------------------------------------------------------------------------- */

function Monitor({ texture, width, height, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const m = useMaterials();
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: texture, toneMapped: true }), [texture]);
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[width + 0.075, height + 0.075, 0.084]} radius={0.035} smoothness={4} material={m.screenFrame} castShadow receiveShadow />
      <mesh position={[0, 0, 0.043]} material={mat}>
        <planeGeometry args={[width, height]} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.028, 0.044]}>
        <circleGeometry args={[0.009, 12]} />
        <meshBasicMaterial color="#d8e7df" toneMapped={false} />
      </mesh>
    </group>
  );
}

export function DeskMonitor({ texture, width, height, x = 0, z = -0.42, topY = 1.0, tilt = -0.12, neck = 0.24 }) {
  const m = useMaterials();
  const cy = topY + neck + height / 2 + 0.04;
  return (
    <group>
      <RoundedBox args={[0.32, 0.034, 0.22]} radius={0.04} smoothness={3} position={[x, topY + 0.017, z]} material={m.furnitureDark} castShadow receiveShadow />
      <RoundedBox args={[0.082, neck, 0.082]} radius={0.03} smoothness={3} position={[x, topY + neck / 2, z]} material={m.metalDark} castShadow />
      <Monitor texture={texture} width={width} height={height} position={[x, cy, z + 0.012]} rotation={[tilt, 0, 0]} />
    </group>
  );
}

function RolledPaper({ position, radius = 0.044, length = 0.58, rotation = [0, 0, 0] }) {
  const m = useMaterials();
  return (
    <group position={position} rotation={rotation}>
      <mesh rotation={[0, 0, Math.PI / 2]} material={m.paper} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, length, 24]} />
      </mesh>
      <mesh position={[length / 2 + 0.003, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.metalDark}>
        <cylinderGeometry args={[radius * 0.58, radius * 0.58, 0.009, 18]} />
      </mesh>
    </group>
  );
}

export function Keyboard({ position, rotation = [0, 0, 0], width = 0.67 }) {
  const m = useMaterials();
  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={[width, 0.032, 0.22]} radius={0.032} smoothness={3} material={m.furnitureDark} castShadow receiveShadow />
      <RoundedBox args={[width - 0.075, 0.009, 0.145]} radius={0.018} smoothness={2} position={[0, 0.019, 0]} material={m.furnitureMid} castShadow />
    </group>
  );
}

function Magnifier({ position }) {
  const m = useMaterials();
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#c8dedb',
    transparent: true,
    opacity: 0.26,
    roughness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    depthWrite: false,
    side: THREE.DoubleSide,
  }), []);
  return (
    <group position={position} rotation={[0, 0.52, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.metal} castShadow>
        <torusGeometry args={[0.15, 0.024, 14, 48]} />
      </mesh>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} material={glass}>
        <circleGeometry args={[0.14, 40]} />
      </mesh>
      <mesh position={[0.325, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.metalDark} castShadow>
        <cylinderGeometry args={[0.025, 0.034, 0.31, 20]} />
      </mesh>
      <mesh position={[0.48, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.037, 0.037, 0.04, 20]} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                             FIELD OBSERVATION DESK                         */
/* -------------------------------------------------------------------------- */

export function FieldDesk({ textures }) {
  const m = useMaterials();
  const TOP = 1.0;
  const mapTex = useMemo(() => makeMapTexture(), []);
  const mapMat = useMemo(() => new THREE.MeshBasicMaterial({ map: mapTex, side: THREE.DoubleSide, toneMapped: true }), [mapTex]);

  return (
    <group name="03-field-desk" position={DESKS.field.position} rotation={[0, DESKS.field.rotation, 0]}>
      <RoundedBox args={[3.04, 0.14, 1.16]} radius={0.07} smoothness={4} position={[0, 0.93, 0]} material={m.furnitureLight} castShadow receiveShadow />
      {/* two heavy, slightly tapered clay pedestals */}
      <RoundedBox args={[0.48, 0.83, 0.82]} radius={0.085} smoothness={4} position={[-1.02, 0.43, -0.025]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[0.48, 0.83, 0.82]} radius={0.085} smoothness={4} position={[1.02, 0.43, -0.025]} material={m.furnitureMid} castShadow receiveShadow />
      {/* dark inset drawer fronts + satin pulls */}
      {[-1.02, 1.02].map((x) => (
        <React.Fragment key={x}>
          <RoundedBox args={[0.31, 0.44, 0.03]} radius={0.045} smoothness={3} position={[x, 0.5, 0.389]} material={m.furnitureDark} castShadow />
          <RoundedBox args={[0.185, 0.036, 0.038]} radius={0.017} smoothness={3} position={[x, 0.58, 0.418]} material={m.metal} castShadow />
          <RoundedBox args={[0.31, 0.175, 0.03]} radius={0.04} smoothness={3} position={[x, 0.21, 0.389]} material={m.furnitureDark} castShadow />
        </React.Fragment>
      ))}
      {/* modesty rail + foot bar */}
      <RoundedBox args={[1.55, 0.26, 0.22]} radius={0.06} smoothness={3} position={[0, 0.79, -0.07]} material={m.furnitureMid} castShadow receiveShadow />
      <mesh position={[0, 0.185, 0.245]} rotation={[0, 0, Math.PI / 2]} material={m.metal} castShadow receiveShadow>
        <cylinderGeometry args={[0.041, 0.041, 1.63, 22]} />
      </mesh>
      {/* brushed edge bar under the top */}
      <RoundedBox args={[2.52, 0.032, 0.036]} radius={0.015} smoothness={2} position={[0, 0.864, 0.564]} material={m.metal} castShadow />

      <DeskMonitor texture={textures.signal} width={0.55} height={0.355} x={-0.9} z={-0.4} topY={TOP} tilt={-0.115} neck={0.235} />
      <DeskMonitor texture={textures.relations} width={0.58} height={0.355} x={0} z={-0.43} topY={TOP} tilt={-0.115} neck={0.235} />
      <DeskMonitor texture={textures.brief} width={0.55} height={0.355} x={0.9} z={-0.4} topY={TOP} tilt={-0.115} neck={0.235} />

      {/* printed contour map, weighted at one corner */}
      <group position={[-0.52, TOP + 0.008, 0.16]} rotation={[0, 0.2, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} material={mapMat}>
          <planeGeometry args={[0.92, 0.575]} />
        </mesh>
        <mesh position={[0.34, 0.035, 0.19]} material={m.metal} castShadow>
          <cylinderGeometry args={[0.065, 0.072, 0.075, 24]} />
        </mesh>
        <mesh position={[0.34, 0.078, 0.19]} material={m.metalDark}>
          <cylinderGeometry args={[0.042, 0.042, 0.025, 20]} />
        </mesh>
      </group>

      <Magnifier position={[-1.07, TOP + 0.036, 0.265]} />

      {/* rolled charts on the right */}
      <RolledPaper position={[0.93, TOP + 0.047, 0.12]} length={0.62} radius={0.043} rotation={[0, 0.08, 0]} />
      <RolledPaper position={[0.93, TOP + 0.138, 0.127]} length={0.58} radius={0.042} rotation={[0, -0.04, 0.015]} />
      <RolledPaper position={[0.95, TOP + 0.048, 0.275]} length={0.57} radius={0.039} rotation={[0, -0.06, 0]} />

      <Keyboard position={[-0.02, TOP + 0.017, 0.255]} rotation={[0, 0.02, 0]} width={0.66} />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                            COGNITION / MENTAT DESK                         */
/* -------------------------------------------------------------------------- */

export function CognitionDesk({ textures }) {
  const m = useMaterials();
  const TOP = 0.99;

  return (
    <group name="04-cognition-desk" position={DESKS.cognition.position} rotation={[0, DESKS.cognition.rotation, 0]}>
      <RoundedBox args={[3.06, 0.14, 1.05]} radius={0.068} smoothness={4} position={[0, 0.92, 0]} material={m.furnitureLight} castShadow receiveShadow />
      {/* asymmetric supports: one monolithic stone pier, one turned cylinder */}
      <RoundedBox args={[1.52, 0.85, 0.58]} radius={0.085} smoothness={4} position={[-0.34, 0.425, -0.075]} material={m.furnitureMid} castShadow receiveShadow />
      <mesh position={[1.04, 0.43, -0.04]} material={m.furnitureDark} castShadow receiveShadow>
        <cylinderGeometry args={[0.27, 0.33, 0.86, 40]} />
      </mesh>
      <mesh position={[1.04, 0.062, -0.04]} material={m.metal} castShadow receiveShadow>
        <cylinderGeometry args={[0.36, 0.37, 0.055, 48]} />
      </mesh>
      <mesh position={[1.04, 0.865, -0.04]} rotation={[Math.PI / 2, 0, 0]} material={m.metal} castShadow>
        <torusGeometry args={[0.275, 0.035, 14, 48]} />
      </mesh>
      {/* drawer faces, kept flush and calm */}
      <RoundedBox args={[1.25, 0.34, 0.03]} radius={0.05} smoothness={3} position={[-0.34, 0.53, 0.225]} material={m.furnitureDark} castShadow />
      <RoundedBox args={[0.38, 0.034, 0.038]} radius={0.016} smoothness={3} position={[-0.34, 0.56, 0.252]} material={m.metal} castShadow />
      <RoundedBox args={[1.32, 0.11, 0.24]} radius={0.045} smoothness={3} position={[-0.34, 0.78, -0.08]} material={m.furnitureMid} castShadow />
      <RoundedBox args={[2.63, 0.032, 0.036]} radius={0.015} smoothness={2} position={[0, 0.852, 0.512]} material={m.metal} castShadow />

      <DeskMonitor texture={textures.relations} width={1.02} height={0.51} x={-0.67} z={-0.39} topY={TOP} tilt={-0.135} neck={0.25} />
      <DeskMonitor texture={textures.signal} width={1.02} height={0.51} x={0.67} z={-0.39} topY={TOP} tilt={-0.135} neck={0.25} />

      <Keyboard position={[-0.64, TOP + 0.017, 0.175]} rotation={[0, -0.035, 0]} width={0.74} />
      <Keyboard position={[0.66, TOP + 0.017, 0.175]} rotation={[0, 0.035, 0]} width={0.74} />

      {/* engraved brass computation ring on the desktop */}
      <group position={[-1.03, TOP + 0.018, 0.2]} rotation={[0, 0.12, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} material={m.metal} castShadow>
          <torusGeometry args={[0.205, 0.018, 12, 64]} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]} material={m.daisInlay} castShadow>
          <torusGeometry args={[0.113, 0.011, 10, 48]} />
        </mesh>
        {[0, Math.PI / 4, Math.PI / 2, (Math.PI * 3) / 4].map((a) => (
          <mesh key={a} rotation={[0, a, 0]} position={[0, 0.004, 0]} material={m.metalDark}>
            <boxGeometry args={[0.395, 0.012, 0.015]} />
          </mesh>
        ))}
        <mesh position={[0, 0.012, 0]} material={m.emissiveCool} castShadow>
          <cylinderGeometry args={[0.038, 0.038, 0.032, 24]} />
        </mesh>
      </group>

      <RoundedBox args={[0.46, 0.045, 0.31]} radius={0.032} smoothness={3} position={[0.97, TOP + 0.025, 0.215]} rotation={[0, -0.18, 0]} material={m.furnitureDark} castShadow receiveShadow />
      <RoundedBox args={[0.39, 0.045, 0.265]} radius={0.032} smoothness={3} position={[0.98, TOP + 0.069, 0.22]} rotation={[0, 0.06, 0]} material={m.paper} castShadow receiveShadow />
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                           VERIFICATION / OPTICS                            */
/* -------------------------------------------------------------------------- */

function OpticsLens({ position, radius, ringY }) {
  const m = useMaterials();
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#bcdad8',
    transparent: true,
    opacity: 0.22,
    roughness: 0.04,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    side: THREE.DoubleSide,
    depthWrite: false,
  }), []);
  const stemTop = ringY - radius - 0.012;
  const stemLen = Math.max(0.02, stemTop - 0.035);
  return (
    <group position={position}>
      <mesh position={[0, 0.028, 0]} material={m.metalDark} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.66, radius * 0.8, 0.055, 28]} />
      </mesh>
      <mesh position={[0, 0.035 + stemLen / 2, 0]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.022, 0.026, stemLen, 18]} />
      </mesh>
      <mesh position={[0, ringY, 0]} material={m.metal} castShadow>
        <torusGeometry args={[radius, 0.022, 14, 48]} />
      </mesh>
      <mesh position={[0, ringY, 0.002]} material={glass}>
        <circleGeometry args={[radius - 0.01, 40]} />
      </mesh>
      <mesh position={[0, ringY, 0.028]} rotation={[Math.PI / 2, 0, 0]} material={m.metalDark}>
        <torusGeometry args={[radius * 0.38, 0.006, 8, 28]} />
      </mesh>
    </group>
  );
}

export function VerifyBench({ textures }) {
  const m = useMaterials();
  const TOP = 0.963;
  return (
    <group name="07-verify-bench" position={DESKS.verify.position} rotation={[0, DESKS.verify.rotation, 0]}>
      <RoundedBox args={[2.36, 0.13, 0.94]} radius={0.06} smoothness={4} position={[0, 0.898, 0]} material={m.furnitureLight} castShadow receiveShadow />
      {/* two trestle-like supports, dark cross rail */}
      <RoundedBox args={[0.37, 0.825, 0.68]} radius={0.075} smoothness={3} position={[-0.76, 0.415, -0.03]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[0.37, 0.825, 0.68]} radius={0.075} smoothness={3} position={[0.76, 0.415, -0.03]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[1.2, 0.15, 0.2]} radius={0.045} smoothness={3} position={[0, 0.55, -0.1]} material={m.furnitureDark} castShadow />
      <mesh position={[0, 0.19, 0.2]} rotation={[0, 0, Math.PI / 2]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.036, 0.036, 1.25, 22]} />
      </mesh>

      {/* optical bench: three brass rings of different apertures */}
      <OpticsLens position={[-0.12, TOP, -0.17]} radius={0.178} ringY={0.41} />
      <OpticsLens position={[0.39, TOP, -0.12]} radius={0.12} ringY={0.3} />
      <OpticsLens position={[0.82, TOP, -0.18]} radius={0.146} ringY={0.385} />

      {/* folders + paper clip detail */}
      <group position={[-0.72, TOP + 0.018, 0.065]} rotation={[0, 0.11, 0]}>
        <RoundedBox args={[0.58, 0.052, 0.43]} radius={0.022} smoothness={3} position={[0, 0.012, 0]} material={m.furnitureMid} castShadow receiveShadow />
        <RoundedBox args={[0.56, 0.045, 0.41]} radius={0.02} smoothness={3} position={[0.02, 0.062, -0.012]} rotation={[0, -0.11, 0]} material={m.paper} castShadow receiveShadow />
        <RoundedBox args={[0.53, 0.034, 0.38]} radius={0.017} smoothness={3} position={[-0.03, 0.102, 0.01]} rotation={[0, 0.08, 0]} material={m.furnitureLight} castShadow receiveShadow />
        <mesh position={[0.16, 0.13, -0.05]} rotation={[Math.PI / 2, 0, 0.25]} material={m.metal}>
          <torusGeometry args={[0.055, 0.011, 10, 24, Math.PI * 1.45]} />
        </mesh>
      </group>

      {/* a long engraved rule and a stamp */}
      <group position={[0.13, TOP + 0.024, 0.355]} rotation={[0, -0.09, 0]}>
        <RoundedBox args={[0.96, 0.029, 0.068]} radius={0.013} smoothness={3} position={[0, 0, 0]} material={m.metal} castShadow receiveShadow />
        {Array.from({ length: 13 }).map((_, i) => (
          <mesh key={i} position={[-0.36 + i * 0.06, 0.017, 0.012]} material={m.metalDark}>
            <boxGeometry args={[0.006, 0.004, i % 4 === 0 ? 0.047 : 0.029]} />
          </mesh>
        ))}
      </group>
      <group position={[0.93, TOP + 0.02, 0.235]}>
        <mesh position={[0, 0.04, 0]} material={m.metalDark} castShadow receiveShadow>
          <cylinderGeometry args={[0.087, 0.1, 0.085, 28]} />
        </mesh>
        <mesh position={[0, 0.118, 0]} material={m.metal} castShadow>
          <cylinderGeometry args={[0.035, 0.05, 0.085, 22]} />
        </mesh>
        <mesh position={[0, 0.178, 0]} material={m.furnitureMid} castShadow>
          <sphereGeometry args={[0.061, 22, 16]} />
        </mesh>
      </group>

      <Monitor texture={textures.brief} width={0.47} height={0.31} position={[-0.6, TOP + 0.258, 0.095]} rotation={[-0.38, 0.24, 0]} />
      <mesh position={[-0.6, TOP + 0.035, 0.092]} rotation={[0, 0.24, -0.38]} material={m.furnitureDark} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.035, 0.37]} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                          SPECIMEN ARCHIVE / AIRLOCK                        */
/* -------------------------------------------------------------------------- */

function Vial({ x, y, radius, height, tint = 0 }) {
  const m = useMaterials();
  return (
    <group position={[x, y + height / 2, 0.22]}>
      <mesh material={m.vialGlass} renderOrder={1}>
        <capsuleGeometry args={[radius, height - radius * 2, 5, 18]} />
      </mesh>
      <mesh position={[0, 0.015, 0]} material={tint ? m.emissiveCoolSoft : m.paper}>
        <cylinderGeometry args={[radius * 0.56, radius * 0.63, height * 0.48, 16]} />
      </mesh>
      <mesh position={[0, height / 2 - 0.006, 0]} material={m.metal}>
        <cylinderGeometry args={[radius * 0.83, radius * 0.88, 0.062, 20]} />
      </mesh>
      <mesh position={[0, height * 0.04, 0]} material={m.paper}>
        <cylinderGeometry args={[radius * 0.992, radius * 0.992, height * 0.2, 18, 1, true]} />
      </mesh>
    </group>
  );
}

export function ArchiveNiche({ position = [-9.48, 2.02, -1.9], rotation = [0, Math.PI / 2, 0] } = {}) {
  const m = useMaterials();
  const darkGlass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#c9dcd7', transparent: true, opacity: 0.11, roughness: 0.07,
    clearcoat: 1, side: THREE.DoubleSide, depthWrite: false,
  }), []);

  const lower = [
    [-.92, .105, .45, 0], [-.64, .082, .54, 1], [-.37, .11, .48, 0], [-.065, .085, .58, 0],
    [.23, .1, .49, 1], [.51, .075, .59, 0], [.79, .098, .46, 0], [.985, .06, .39, 1],
  ];
  const upper = [
    [-.86, .085, .48, 0], [-.55, .11, .55, 1], [-.2, .078, .52, 0], [.15, .104, .48, 0],
    [.47, .08, .57, 1], [.82, .095, .44, 0],
  ];

  return (
    <group name="06-sample-archive" position={position} rotation={rotation}>
      {/* deep frame, back panel, transparent front */}
      <RoundedBox args={[2.68, 2.1, 0.08]} radius={0.035} smoothness={3} position={[0, 0, 0.035]} material={m.furnitureDark} castShadow receiveShadow />
      <RoundedBox args={[0.18, 2.08, 0.34]} radius={0.055} smoothness={3} position={[-1.25, 0, 0.175]} material={m.wallAlt} castShadow receiveShadow />
      <RoundedBox args={[0.18, 2.08, 0.34]} radius={0.055} smoothness={3} position={[1.25, 0, 0.175]} material={m.wallAlt} castShadow receiveShadow />
      <RoundedBox args={[2.69, 0.19, 0.37]} radius={0.055} smoothness={3} position={[0, 0.955, 0.183]} material={m.wallCap} castShadow receiveShadow />
      <RoundedBox args={[2.69, 0.19, 0.38]} radius={0.055} smoothness={3} position={[0, -0.955, 0.188]} material={m.wallCap} castShadow receiveShadow />
      <RoundedBox args={[2.27, 0.052, 0.27]} radius={0.022} smoothness={3} position={[0, -0.36, 0.195]} material={m.metal} castShadow receiveShadow />
      <RoundedBox args={[2.28, 2.3, 0.022]} radius={0.02} smoothness={2} position={[0, 0, 0.338]} material={darkGlass} renderOrder={2} />

      {/* low row, standing on the bottom reveal */}
      {lower.map(([x, r, h, tint], i) => (
        <Vial key={`l${i}`} x={x} y={-0.855} radius={r} height={h} tint={tint} />
      ))}
      {/* upper row on brass shelf */}
      {upper.map(([x, r, h, tint], i) => (
        <Vial key={`u${i}`} x={x} y={-0.355} radius={r} height={h} tint={tint} />
      ))}
      {/* tiny backlit index card */}
      <RoundedBox args={[0.22, 0.145, 0.025]} radius={0.025} smoothness={3} position={[.96, -0.64, 0.185]} material={m.emissiveWarm} castShadow />
      <RoundedBox args={[0.45, 0.034, 0.28]} radius={0.018} smoothness={3} position={[-.78, .775, .17]} material={m.metalDark} />
      <mesh position={[-.78, .795, .18]} material={m.metal} castShadow>
        <cylinderGeometry args={[.11, .13, .11, 32]} />
      </mesh>
      <mesh position={[-.5, .795, .18]} material={m.metal} castShadow>
        <cylinderGeometry args={[.08, .1, .075, 28]} />
      </mesh>
    </group>
  );
}

export function Airlock({ position = [-9.47, 0, 4.34], rotation = [0, Math.PI / 2, 0] } = {}) {
  const m = useMaterials();
  return (
    <group name="airlock" position={position} rotation={rotation}>
      {/* heavy portal frame in wall plaster */}
      <RoundedBox args={[0.26, 3.22, 0.34]} radius={0.055} smoothness={4} position={[-0.94, 1.61, 0.115]} material={m.wallAlt} castShadow receiveShadow />
      <RoundedBox args={[0.26, 3.22, 0.34]} radius={0.055} smoothness={4} position={[0.94, 1.61, 0.115]} material={m.wallAlt} castShadow receiveShadow />
      <RoundedBox args={[2.14, 0.25, 0.36]} radius={0.055} smoothness={4} position={[0, 3.1, 0.12]} material={m.wallCap} castShadow receiveShadow />
      {/* dark blast door */}
      <RoundedBox args={[1.6, 2.95, 0.105]} radius={0.05} smoothness={4} position={[0, 1.53, 0.04]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[1.34, 2.68, 0.055]} radius={0.055} smoothness={4} position={[0, 1.55, 0.1]} material={m.furnitureDark} castShadow receiveShadow />
      {/* vault seal */}
      <group position={[0, 1.61, 0.132]}>
        <mesh material={m.metal} castShadow>
          <torusGeometry args={[0.455, 0.052, 18, 64]} />
        </mesh>
        <mesh material={m.metalDark} castShadow>
          <torusGeometry args={[0.27, 0.025, 14, 48]} />
        </mesh>
        <RoundedBox args={[0.68, 0.075, 0.074]} radius={0.03} smoothness={3} material={m.metal} castShadow />
        <RoundedBox args={[0.075, 0.68, 0.074]} radius={0.03} smoothness={3} position={[0, 0, 0.006]} material={m.metal} castShadow />
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.048]} material={m.furnitureDark} castShadow>
          <cylinderGeometry args={[0.135, 0.15, 0.1, 30]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.104]} material={m.metal} castShadow>
          <cylinderGeometry args={[0.062, 0.075, 0.035, 26]} />
        </mesh>
      </group>
      {/* threshold + kick plates */}
      <RoundedBox args={[2.08, 0.085, 0.44]} radius={0.035} smoothness={3} position={[0, 0.045, 0.22]} material={m.metalDark} castShadow receiveShadow />
      <RoundedBox args={[1.32, 0.065, 0.036]} radius={0.018} smoothness={3} position={[0, 0.18, 0.142]} material={m.metalDark} castShadow />
      {[0, 1].map((i) => (
        <mesh key={i} position={[-0.64 + i * 1.28, 2.98, 0.142]} material={m.emissiveWarm}>
          <boxGeometry args={[0.1, 0.036, 0.018]} />
        </mesh>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*                        M01 SCALE MANNEQUINS (not final cast)                */
/* -------------------------------------------------------------------------- */

export function ClayFigure({ variant = 'watcher', position, rotation = 0, scale = 1 }) {
  const m = useMaterials();
  const isWatcher = variant === 'watcher';
  const isEcologist = variant === 'ecologist';
  const leg = isWatcher ? 0.0 : 0.05;

  const robeGeo = useMemo(() => {
    const pts = isWatcher
      ? [
          [0.0, 0.02], [0.27, 0.02], [0.302, 0.065], [0.29, 0.16], [0.255, 0.56],
          [0.218, 0.96], [0.235, 1.12], [0.275, 1.28], [0.245, 1.385], [0.13, 1.455], [0.09, 1.48], [0, 1.48],
        ]
      : [
          [0.0, 0.37], [0.24, 0.37], [0.252, 0.47], [0.225, 0.86], [0.235, 1.02],
          [0.285, 1.24], [0.258, 1.36], [0.13, 1.45], [0.09, 1.48], [0, 1.48],
        ];
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 28);
  }, [isWatcher]);

  const armGeo = useMemo(() => new THREE.CapsuleGeometry(0.066, 0.46, 5, 12), []);
  const legGeo = useMemo(() => new THREE.CapsuleGeometry(0.078, 0.56, 5, 12), []);

  return (
    <group name={`scale-mannequin-${variant}`} position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh geometry={robeGeo} material={m.mannequin} castShadow receiveShadow />
      {/* head (faceless on purpose — this is a scale figure, not a final character) */}
      <mesh position={[0, 1.607, isWatcher ? 0 : 0.012]} material={m.mannequinHead} castShadow receiveShadow>
        <sphereGeometry args={[isWatcher ? 0.158 : 0.15, 28, 22]} />
      </mesh>
      <mesh position={[0, 1.455, 0.012]} material={m.mannequin} castShadow>
        <cylinderGeometry args={[0.085, 0.094, 0.11, 20]} />
      </mesh>
      {/* simple arms */}
      <mesh geometry={armGeo} position={[-0.287, 1.085, 0.045]} rotation={[0.02, 0, 0.15]} material={m.mannequin} castShadow />
      <mesh geometry={armGeo} position={[0.287, 1.085, 0.045]} rotation={[isEcologist ? -0.46 : 0.02, 0, isEcologist ? -0.3 : -0.15]} material={m.mannequin} castShadow />
      {!isWatcher && (
        <>
          <mesh geometry={legGeo} position={[-0.12, 0.41, 0]} material={m.mannequin} castShadow />
          <mesh geometry={legGeo} position={[0.12, 0.41, 0]} material={m.mannequin} castShadow />
          <mesh position={[-0.12, 0.052, 0.06]} rotation={[0, 0, Math.PI / 2]} material={m.mannequin} castShadow>
            <capsuleGeometry args={[0.076, 0.13, 4, 12]} />
          </mesh>
          <mesh position={[0.12, 0.052, 0.06]} rotation={[0, 0, Math.PI / 2]} material={m.mannequin} castShadow>
            <capsuleGeometry args={[0.076, 0.13, 4, 12]} />
          </mesh>
        </>
      )}
      {/* subtle clay-mantle variation so the three silhouettes are not identical */}
      {isWatcher && (
        <mesh position={[0, 1.38, -0.02]} rotation={[Math.PI / 2, 0, 0]} material={m.mannequin} castShadow>
          <torusGeometry args={[0.26, 0.055, 10, 28]} />
        </mesh>
      )}
      {variant === 'mentat' && (
        <mesh position={[0, 1.555, 0.012]} rotation={[Math.PI / 2, 0, 0]} material={m.metalDark} castShadow>
          <torusGeometry args={[0.153, 0.018, 8, 32]} />
        </mesh>
      )}
      {isEcologist && (
        <mesh position={[0, 1.2, -0.235]} rotation={[0.15, 0, 0]} material={m.furnitureDark} castShadow>
          <boxGeometry args={[0.4, 0.42, 0.15]} />
        </mesh>
      )}
    </group>
  );
}
