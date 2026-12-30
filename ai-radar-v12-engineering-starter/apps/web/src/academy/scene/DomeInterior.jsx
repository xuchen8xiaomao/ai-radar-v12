import React, { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { useMaterials } from './materials.js';
import { FIGURES, FLOOR_Y } from './layout.js';
import { DOME } from './domeConfig.js';
import { DaisAndFloorInlays, ObservationWall } from './Architecture.jsx';
import {
  Holotable,
  FieldDesk,
  CognitionDesk,
  VerifyBench,
  ArchiveNiche,
  Airlock,
  ClayFigure,
} from './Stations.jsx';
import { makeScreenTexture } from './canvasTextures.js';
import { ProductResearchDesk, TechnologyResearchDesk } from './KnowledgeDesks.jsx';

/**
 * Everything the visitor sees inside the dome.
 * The three workstations, holotable, screens and scale mannequins are reused from M01 v1.
 * Only the architectural shell is new; wall-mounted v1 pieces are re-seated on the rock interior.
 */
export default function DomeInterior({ reducedMotion = false }) {
  const m = useMaterials();
  const textures = useMemo(() => ({
    signal: makeScreenTexture('signal'),
    relations: makeScreenTexture('relations'),
    brief: makeScreenTexture('brief'),
  }), []);

  // Mount the old wall-mounted pieces onto the inner curved rock surface.
  const archiveAngle = -1.73;
  const archiveRadius = 12.62;
  const archivePos = [archiveRadius * Math.sin(archiveAngle), 2.02, archiveRadius * Math.cos(archiveAngle)];
  const airlockAngle = -1.08;
  const airlockRadius = 12.72;
  const airlockPos = [airlockRadius * Math.sin(airlockAngle), 0, airlockRadius * Math.cos(airlockAngle)];

  return (
    <group name="interior-reused-from-m01-v1">
      {/* circular floor inside the dome: the old v1 dais, rings and floor paths sit on this */}
      <mesh position={[0, FLOOR_Y - 0.085, 0]} material={m.floor} receiveShadow castShadow>
        <cylinderGeometry args={[13.06, 13.04, 0.17, 128]} />
      </mesh>
      <mesh position={[0, FLOOR_Y + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.daisInlay} receiveShadow>
        <ringGeometry args={[12.28, 12.33, 128]} />
      </mesh>
      <mesh position={[0, FLOOR_Y + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} material={m.floorPath} receiveShadow>
        <ringGeometry args={[9.64, 9.7, 128]} />
      </mesh>

      <DaisAndFloorInlays />
      <Holotable reducedMotion={reducedMotion} />
      {/* Five desks on the window-facing semicircle, arranged by DESKS in layout.js. */}
      <CognitionDesk textures={textures} />
      <VerifyBench textures={textures} />
      <ProductResearchDesk textures={textures} />
      <FieldDesk textures={textures} />
      <TechnologyResearchDesk textures={textures} />

      {/* The v1 observation wall was embedded in a rectangular wall. It is now held by a massive
          freestanding dark instrument slab so the three screens still read as one monument. */}
      <group name="observation-monolith-backing">
        {/* Centred on X=0, directly opposite the front window on the building's central axis. */}
        <RoundedBox args={[11.5, 4.62, 0.62]} radius={0.095} smoothness={4} position={[0, 2.335, -7.07]} material={m.metalDark} castShadow receiveShadow />
        <RoundedBox args={[11.95, 0.24, 1.05]} radius={0.055} smoothness={4} position={[0, 0.125, -7.05]} material={m.furnitureDark} castShadow receiveShadow />
        {[-1, 1].map((s, i) => (
          <RoundedBox key={i} args={[0.32, 4.15, 0.72]} radius={0.06} smoothness={3} position={[s * 5.6, 2.3, -6.96]} material={m.furnitureDark} castShadow receiveShadow />
        ))}
      </group>
      <ObservationWall />

      <ArchiveNiche position={archivePos} rotation={[0, archiveAngle + Math.PI, 0]} />
      <Airlock position={airlockPos} rotation={[0, airlockAngle + Math.PI, 0]} />

      <ClayFigure variant="watcher" {...FIGURES.watcher} />
      <ClayFigure variant="ecologist" {...FIGURES.ecologist} />
      <ClayFigure variant="mentat" {...FIGURES.mentat} />
    </group>
  );
}

export const DOME_FURNITURE_EXTENT = {
  radius: DOME.radius,
  floorRadius: 13.06,
};
