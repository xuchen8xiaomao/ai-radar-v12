import React, { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { useMaterials } from './materials.js';
import { DESKS } from './layout.js';
import { DeskMonitor, Keyboard } from './Stations.jsx';

/**
 * Two additional research desks so that the circular timeline table is surrounded by five desks
 * in total (see DESKS in layout.js for the radial fan). Both are original furniture in the same
 * clay-maquette language as the earlier three stations.
 */

function SharedDrawer({ x, y = 0.51, z = 0.333, width = 0.3, height = 0.4 }) {
  const m = useMaterials();
  return (
    <>
      <RoundedBox args={[width, height, 0.03]} radius={0.042} smoothness={3} position={[x, y, z]} material={m.furnitureDark} castShadow />
      <RoundedBox args={[width * 0.6, 0.035, 0.038]} radius={0.017} smoothness={3} position={[x, y + height * 0.2, z + 0.028]} material={m.metal} castShadow />
    </>
  );
}

/** 07 — 知识沉淀：产品研究。单主屏 + 副屏，摊开的产品笔记、样本卡与成叠资料。 */
export function ProductResearchDesk({ textures }) {
  const m = useMaterials();
  const TOP = 1.011;
  const paperMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d9d1bf', roughness: 0.93, metalness: 0 }), []);
  const lineMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#55615b', transparent: true, opacity: 0.55 }), []);

  return (
    <group name="07-product-research-desk" position={DESKS.product.position} rotation={[0, DESKS.product.rotation, 0]}>
      <RoundedBox args={[2.72, 0.14, 1.06]} radius={0.07} smoothness={4} position={[0, 0.94, 0]} material={m.furnitureLight} castShadow receiveShadow />
      <RoundedBox args={[0.47, 0.87, 0.77]} radius={0.085} smoothness={4} position={[-0.9, 0.435, -0.025]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[0.47, 0.87, 0.77]} radius={0.085} smoothness={4} position={[0.9, 0.435, -0.025]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[1.37, 0.25, 0.22]} radius={0.06} smoothness={3} position={[0, 0.79, -0.06]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[2.2, 0.031, 0.036]} radius={0.015} smoothness={2} position={[0, 0.871, 0.516]} material={m.metal} castShadow />
      <SharedDrawer x={-0.9} />
      <SharedDrawer x={0.9} />
      {/* slim brass side rail, echoes the earlier furniture family */}
      <mesh position={[0, 0.19, 0.34]} rotation={[0, 0, Math.PI / 2]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.032, 0.032, 1.55, 20]} />
      </mesh>

      <DeskMonitor texture={textures.brief} width={0.94} height={0.48} x={-0.46} z={-0.36} topY={TOP} tilt={-0.13} neck={0.25} />
      <DeskMonitor texture={textures.signal} width={0.54} height={0.36} x={0.69} z={-0.34} topY={TOP} tilt={-0.18} neck={0.18} />

      {/* open product-research workbook: cover + two page spreads + ruled lines */}
      <group position={[-0.52, TOP + 0.013, 0.205]} rotation={[0, 0.1, 0]}>
        <RoundedBox args={[0.7, 0.036, 0.46]} radius={0.022} smoothness={3} material={m.furnitureDark} castShadow receiveShadow />
        <RoundedBox args={[0.326, 0.022, 0.415]} radius={0.014} smoothness={2} position={[-0.17, 0.027, -0.002]} rotation={[0, 0.02, -0.025]} material={paperMat} castShadow />
        <RoundedBox args={[0.326, 0.022, 0.415]} radius={0.014} smoothness={2} position={[0.17, 0.026, 0.0]} rotation={[0, -0.02, 0.022]} material={paperMat} castShadow />
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[-0.172, 0.041, -0.12 + i * 0.058]} rotation={[-Math.PI / 2, 0, 0]} material={lineMat}>
            <planeGeometry args={[i === 3 ? 0.19 : 0.25, 0.013]} />
          </mesh>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0.168, 0.0405, -0.13 + i * 0.053]} rotation={[-Math.PI / 2, 0, 0]} material={lineMat}>
            <planeGeometry args={[i === 4 ? 0.17 : 0.245, 0.011]} />
          </mesh>
        ))}
        <RoundedBox args={[0.03, 0.012, 0.3]} radius={0.012} smoothness={2} position={[0, 0.044, 0]} material={m.metal} castShadow />
      </group>

      {/* sample cards + one pinned prototype token */}
      <group position={[0.86, TOP + 0.018, 0.25]} rotation={[0, -0.24, 0]}>
        <RoundedBox args={[0.38, 0.032, 0.27]} radius={0.022} smoothness={3} position={[0, 0.014, 0]} material={m.furnitureMid} castShadow receiveShadow />
        <RoundedBox args={[0.35, 0.026, 0.245]} radius={0.02} smoothness={3} position={[-0.035, 0.046, 0.015]} rotation={[0, 0.12, 0]} material={m.paper} castShadow receiveShadow />
        <mesh position={[0.03, 0.078, 0.025]} rotation={[Math.PI / 2, 0, 0]} material={m.daisInlay} castShadow>
          <torusGeometry args={[0.062, 0.016, 10, 32]} />
        </mesh>
        <mesh position={[0.03, 0.078, 0.025]} rotation={[Math.PI / 2, 0, 0]} material={m.emissiveCool} castShadow>
          <torusGeometry args={[0.026, 0.008, 8, 24]} />
        </mesh>
      </group>

      <Keyboard position={[0.04, TOP + 0.017, 0.37]} rotation={[0, -0.015, 0]} width={0.63} />
    </group>
  );
}

/** 08 — 知识沉淀：技术研究。双联竖屏 + 桌面计算塔、逻辑草图和手册。 */
export function TechnologyResearchDesk({ textures }) {
  const m = useMaterials();
  const TOP = 0.982;
  const paperMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#d8d0bf', roughness: 0.93, metalness: 0 }), []);
  return (
    <group name="08-technology-research-desk" position={DESKS.technology.position} rotation={[0, DESKS.technology.rotation, 0]}>
      <RoundedBox args={[2.96, 0.142, 1.04]} radius={0.065} smoothness={4} position={[0, 0.911, 0]} material={m.furnitureLight} castShadow receiveShadow />
      {/* heavier asymmetric base: broad stone pier on the left, twin slim pylons under the right */}
      <RoundedBox args={[1.38, 0.84, 0.62]} radius={0.075} smoothness={4} position={[-0.55, 0.42, -0.07]} material={m.furnitureMid} castShadow receiveShadow />
      <RoundedBox args={[0.25, 0.84, 0.63]} radius={0.07} smoothness={4} position={[0.53, 0.42, -0.07]} material={m.furnitureDark} castShadow receiveShadow />
      <RoundedBox args={[0.25, 0.84, 0.63]} radius={0.07} smoothness={4} position={[1.03, 0.42, -0.07]} material={m.furnitureDark} castShadow receiveShadow />
      <RoundedBox args={[1.0, 0.31, 0.03]} radius={0.044} smoothness={3} position={[-0.55, 0.53, 0.244]} material={m.furnitureDark} castShadow />
      <RoundedBox args={[0.32, 0.033, 0.038]} radius={0.015} smoothness={2} position={[-0.55, 0.56, 0.272]} material={m.metal} castShadow />
      <RoundedBox args={[2.55, 0.031, 0.036]} radius={0.015} smoothness={2} position={[0, 0.842, 0.508]} material={m.metal} castShadow />
      <mesh position={[0.69, 0.18, 0.16]} rotation={[0, 0, Math.PI / 2]} material={m.metal} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.88, 20]} />
      </mesh>

      <DeskMonitor texture={textures.relations} width={0.65} height={0.49} x={-0.55} z={-0.37} topY={TOP} tilt={-0.12} neck={0.24} />
      <DeskMonitor texture={textures.signal} width={0.65} height={0.49} x={0.13} z={-0.37} topY={TOP} tilt={-0.12} neck={0.24} />
      {/* small tilted debug screen on the right corner */}
      <DeskMonitor texture={textures.brief} width={0.46} height={0.29} x={-1.08} z={-0.11} topY={TOP} tilt={-0.32} neck={0.12} />

      {/* compact compute tower with slotted vents and status lights */}
      <group position={[1.04, TOP + 0.013, -0.09]} rotation={[0, -0.16, 0]}>
        <RoundedBox args={[0.37, 0.055, 0.43]} radius={0.025} smoothness={3} position={[0, 0.027, 0]} material={m.furnitureDark} castShadow receiveShadow />
        <RoundedBox args={[0.33, 0.5, 0.39]} radius={0.05} smoothness={4} position={[0, 0.3, 0]} material={m.furnitureDark} castShadow receiveShadow />
        <RoundedBox args={[0.262, 0.33, 0.025]} radius={0.035} smoothness={3} position={[0, 0.31, 0.197]} material={m.metalDark} castShadow />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0, 0.195 + i * 0.048, 0.213]} material={m.metal}>
            <boxGeometry args={[0.19, 0.016, 0.018]} />
          </mesh>
        ))}
        <mesh position={[-0.075, 0.49, 0.198]} material={m.emissiveCool}>
          <sphereGeometry args={[0.016, 12, 8]} />
        </mesh>
        <mesh position={[-0.022, 0.49, 0.198]} material={m.emissiveCoolSoft}>
          <sphereGeometry args={[0.013, 12, 8]} />
        </mesh>
        <mesh position={[0.032, 0.49, 0.198]} material={m.emissiveWarm}>
          <sphereGeometry args={[0.011, 12, 8]} />
        </mesh>
      </group>

      {/* technical manual stack + rolled schematic */}
      <group position={[0.68, TOP + 0.019, 0.255]} rotation={[0, 0.13, 0]}>
        <RoundedBox args={[0.49, 0.044, 0.32]} radius={0.024} smoothness={3} position={[0, 0.012, 0]} material={m.furnitureMid} castShadow receiveShadow />
        <RoundedBox args={[0.46, 0.04, 0.3]} radius={0.022} smoothness={3} position={[0.018, 0.054, 0.014]} rotation={[0, -0.12, 0]} material={paperMat} castShadow receiveShadow />
        <RoundedBox args={[0.43, 0.035, 0.285]} radius={0.02} smoothness={3} position={[-0.014, 0.093, 0.003]} rotation={[0, 0.09, 0]} material={m.furnitureLight} castShadow receiveShadow />
        <mesh position={[0.13, 0.121, -0.018]} rotation={[Math.PI / 2, 0, 0.3]} material={m.metal}>
          <torusGeometry args={[0.046, 0.009, 10, 24, Math.PI * 1.5]} />
        </mesh>
      </group>
      <mesh position={[-0.97, TOP + 0.044, 0.26]} rotation={[0, 0.2, Math.PI / 2]} material={m.paper} castShadow receiveShadow>
        <cylinderGeometry args={[0.038, 0.038, 0.46, 22]} />
      </mesh>
      <Keyboard position={[-0.2, TOP + 0.017, 0.345]} rotation={[0, -0.02, 0]} width={0.69} />
    </group>
  );
}
