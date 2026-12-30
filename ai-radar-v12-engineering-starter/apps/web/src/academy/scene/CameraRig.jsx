import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { DOME_CAMERA, ORBIT_CLEARANCE } from './domeConfig.js';
import { sandHeight } from './sandField.js';

/**
 * Two interactive review cameras, both driven by the same OrbitControls:
 *  exterior — low three-quarter view of the dome on its sand wall; drag orbits around the dome,
 *             wheel zooms. A hard terrain guard always keeps the camera >= ORBIT_CLEARANCE
 *             above the sampled sand surface at its (x,z). It slides over dunes, never under them.
 *  interior — raised observation position inside the dome; drag orbits around the room centre,
 *             wheel zooms. Constraints keep the camera inside the shell and above the furniture.
 *
 * Switching view (or clicking the active view button again) snaps back to that view's default framing.
 */
export default function CameraRig({ view }) {
  const { camera } = useThree();
  const controls = useRef();
  const activeView = view === 'interior' ? 'interior' : 'exterior';
  const cfg = DOME_CAMERA[activeView];

  useFrame(() => {
    const c = controls.current;
    if (!c) return;

    if (window.__DUNE_ACADEMY_SNAP_VIEW__ === activeView) {
      camera.position.fromArray(cfg.position);
      camera.fov = cfg.fov;
      camera.updateProjectionMatrix();
      c.target.fromArray(cfg.target);
      camera.lookAt(c.target);
      c.update();
      delete window.__DUNE_ACADEMY_SNAP_VIEW__;
    }

    if (activeView === 'exterior') {
      // Runs after OrbitControls' priority -1 update. If inertia / zoom pushes the camera into
      // the dune, lift it onto the sand surface + clearance immediately and keep aiming at target.
      const ground = sandHeight(camera.position.x, camera.position.z);
      const minY = ground + ORBIT_CLEARANCE;
      let clamped = false;
      if (camera.position.y < minY) {
        camera.position.y = minY;
        camera.lookAt(c.target);
        clamped = true;
      }
      window.__DUNE_ACADEMY_VIEW_GUARD__ = {
        view: 'exterior',
        cameraY: camera.position.y,
        ground,
        clearance: ORBIT_CLEARANCE,
        actualClearance: camera.position.y - ground,
        clamped,
        camera: camera.position.toArray(),
        target: c.target.toArray(),
      };
    } else {
      window.__DUNE_ACADEMY_VIEW_GUARD__ = {
        view: 'interior',
        cameraY: camera.position.y,
        clamped: false,
        camera: camera.position.toArray(),
        target: c.target.toArray(),
        distance: camera.position.distanceTo(c.target),
      };
    }
  });

  return (
    <OrbitControls
      key={activeView}
      ref={controls}
      makeDefault
      enabled
      target={cfg.target}
      enableDamping
      dampingFactor={0.075}
      enablePan={false}
      minDistance={cfg.orbit.minDistance}
      maxDistance={cfg.orbit.maxDistance}
      minPolarAngle={cfg.orbit.minPolarAngle}
      maxPolarAngle={cfg.orbit.maxPolarAngle}
      rotateSpeed={cfg.orbit.rotateSpeed}
      zoomSpeed={cfg.orbit.zoomSpeed}
    />
  );
}
