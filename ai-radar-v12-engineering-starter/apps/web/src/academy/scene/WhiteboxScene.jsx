import React, { useMemo } from 'react';
import { Html } from '@react-three/drei';
import { createMaterials, MaterialsContext } from './materials.js';
import DomeArchitecture from './DomeArchitecture.jsx';
import Desert from './Desert.jsx';
import DomeInterior from './DomeInterior.jsx';
import Lighting from './Lighting.jsx';
import CameraRig from './CameraRig.jsx';
import { ACADEMY_CONTENT } from '../academy-content.ts';

/**
 * M01 v2 — a complete hemispherical black-rock dome in a procedural desert.
 * The interior furniture is carried over from v1; architecture and environment are new.
 */
export default function WhiteboxScene({ view, labels, reducedMotion, onActivate }) {
  const materials = useMemo(() => createMaterials(false), []);
  const pins = ACADEMY_CONTENT.labels[view === 'interior' ? 'interior' : 'exterior'];

  return (
    <MaterialsContext.Provider value={materials}>
      <Lighting />
      <Desert />
      <DomeArchitecture />
      <DomeInterior reducedMotion={reducedMotion} />
      <CameraRig view={view} reducedMotion={reducedMotion} />
      {labels && pins.map((a) => {
        const action = a.action;
        const body = (
          <>
            <span className="pin-id">{a.id}</span>
            <span className="pin-copy">
              <strong>{a.name}</strong>
              <small>{a.en}</small>
            </span>
            {action && <span className="pin-go" aria-hidden="true">↗</span>}
          </>
        );
        return (
          <Html
            key={`${view}-${a.id}`}
            position={a.pos}
            center
            zIndexRange={[30, 0]}
            style={{ pointerEvents: action ? 'auto' : 'none' }}
          >
            {action ? (
              <button
                type="button"
                className={`pin pin-action pin-${a.id}`}
                data-academy-action={action.kind ? `${action.destination}:${action.kind}` : action.destination}
                aria-label={`打开${a.name}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onActivate?.(action.destination, action.kind ? { kind: action.kind } : undefined);
                }}
              >
                {body}
              </button>
            ) : (
              <div className={`pin pin-${a.id}`}>{body}</div>
            )}
          </Html>
        );
      })}
    </MaterialsContext.Provider>
  );
}
