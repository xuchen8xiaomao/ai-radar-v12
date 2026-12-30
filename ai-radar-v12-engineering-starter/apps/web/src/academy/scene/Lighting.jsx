import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DOME } from './domeConfig.js';

/**
 * Shared light rig for M01 v2:
 *  - low warm "sun" from behind-left of the dome + cool sky fill on the camera side
 *  - warm interior practicals and a cool screen spill so the v1 clay furniture reads through the opening
 */
export default function Lighting() {
  const sun = useRef();
  const sunTarget = useMemo(() => new THREE.Object3D(), []);
  // The visible sky glow sits low on the back-left horizon for atmosphere. The key light comes
  // slightly more from the front-left so dune flanks, the dome's carved face and its rim all read.
  const lightDir = useMemo(() => new THREE.Vector3(...DOME.lightDirection).normalize(), []);
  const sunPos = useMemo(() => lightDir.clone().multiplyScalar(68), [lightDir]);
  useEffect(() => {
    sunTarget.position.set(0, 0, 0);
    sunTarget.updateMatrixWorld();
    if (sun.current) sun.current.target = sunTarget;
  }, [sunTarget]);

  return (
    <>
      <primitive object={sunTarget} />
      <hemisphereLight args={['#b9cdd5', '#8a6349', 0.56]} />

      {/* low warm sun behind-left: rim on the black rock + long shadows, cast across indoors */}
      <directionalLight
        ref={sun}
        position={[sunPos.x, sunPos.y, sunPos.z]}
        intensity={4.7}
        color="#ffd0a0"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-34}
        shadow-camera-right={34}
        shadow-camera-top={34}
        shadow-camera-bottom={-34}
        shadow-camera-near={0.5}
        shadow-camera-far={170}
        shadow-bias={-0.00035}
        shadow-normalBias={0.07}
      />

      {/* cool sky fill from the right/back keeps the shadowed basalt from going pitch black */}
      <directionalLight position={[28, 25, -10]} intensity={0.9} color="#b9d8e5" />
      {/* gentle warm bounce from sunlit sand in front */}
      <directionalLight position={[-10, 5, 30]} intensity={0.26} color="#ffd3a3" />

      {/* interior: warm architectural practicals + cool spill from the triptych */}
      <pointLight position={[0.4, 9.2, 1.8]} intensity={430} distance={28} decay={2} color="#ffe0bb" />
      <pointLight position={[4.6, 4.7, 3.8]} intensity={72} distance={18} decay={2} color="#ffcf9c" />
      <pointLight position={[-3.2, 3.6, -5.15]} intensity={165} distance={20} decay={2} color="#88c9d2" />
      <pointLight position={[-7.8, 3.6, 0.2]} intensity={52} distance={13} decay={2} color="#ffd9ad" />

      <ambientLight intensity={0.09} color="#b9c9c6" />
    </>
  );
}
