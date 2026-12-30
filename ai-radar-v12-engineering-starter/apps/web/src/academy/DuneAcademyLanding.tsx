import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import WhiteboxScene from './scene/WhiteboxScene.jsx';
import { DOME_CAMERA } from './scene/domeConfig.js';
import { ACADEMY_CONTENT, type AcademyDestination, type AcademyResearchKind, type AcademyView } from './academy-content';

type AcademyNavigate = (destination: AcademyDestination, options?: { kind?: AcademyResearchKind }) => void;
import './academy.css';

function academyWindow(): Window & {
  __DUNE_ACADEMY_READY__?: boolean;
  __DUNE_ACADEMY_SNAP_VIEW__?: AcademyView;
  __DUNE_ACADEMY_VIEW_GUARD__?: unknown;
  __DUNE_ACADEMY__?: unknown;
} {
  return window as unknown as Window & {
    __DUNE_ACADEMY_READY__?: boolean;
    __DUNE_ACADEMY_SNAP_VIEW__?: AcademyView;
    __DUNE_ACADEMY_VIEW_GUARD__?: unknown;
    __DUNE_ACADEMY__?: unknown;
  };
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

function useWebglAvailable() {
  return useMemo(() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
    } catch {
      return false;
    }
  }, []);
}

class SceneErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.error('Dune AI Academy scene error', error);
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="webgl-fallback">
          <span className="eyebrow">{ACADEMY_CONTENT.fallback.eyebrow}</span>
          <h1>{ACADEMY_CONTENT.fallback.title}</h1>
          <p>{ACADEMY_CONTENT.fallback.body}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function DuneAcademyLanding({ onNavigate }: { onNavigate: AcademyNavigate }) {
  const reducedMotion = usePrefersReducedMotion();
  const webgl = useWebglAvailable();
  const [view, setViewState] = useState<AcademyView>('exterior');
  const [labels, setLabels] = useState(true);
  const [chrome, setChrome] = useState(true);
  const [ready, setReady] = useState(false);
  const glRef = useRef<THREE.WebGLRenderer | null>(null);

  const goView = useCallback((next: AcademyView) => {
    academyWindow().__DUNE_ACADEMY_SNAP_VIEW__ = next;
    setViewState(next);
  }, []);
  const goExterior = useCallback(() => goView('exterior'), [goView]);
  const goInterior = useCallback(() => goView('interior'), [goView]);
  const toggleLabels = useCallback(() => setLabels((value) => !value), []);
  const toggleChromeForCapture = useCallback((visible: boolean) => setChrome(visible), []);

  // Landing is a fixed full-viewport scene: prevent the host document from scrolling behind it,
  // and use the academy name as the document title while this screen is active.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousTitle = document.title;
    document.body.style.overflow = 'hidden';
    document.title = ACADEMY_CONTENT.identity.title;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const win = academyWindow();
    win.__DUNE_ACADEMY_READY__ = false;
    return () => {
      delete win.__DUNE_ACADEMY_READY__;
      delete win.__DUNE_ACADEMY__;
      delete win.__DUNE_ACADEMY_SNAP_VIEW__;
      delete win.__DUNE_ACADEMY_VIEW_GUARD__;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();
      if (key === '1') goView('exterior');
      else if (key === '2') goView('interior');
      else if (key === 'l') setLabels((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goView]);

  // Small inspection bridge used by the integration QA scripts. No network or host dependency.
  useEffect(() => {
    const win = academyWindow();
    win.__DUNE_ACADEMY__ = {
      setView: goView,
      setLabels,
      setChrome: toggleChromeForCapture,
      getState: () => ({ view, labels, chrome, ready }),
      getViewGuard: () => win.__DUNE_ACADEMY_VIEW_GUARD__ ?? null,
      getRendererStats: () => {
        const gl = glRef.current;
        if (!gl) return null;
        return {
          calls: gl.info.render.calls,
          triangles: gl.info.render.triangles,
          geometries: gl.info.memory.geometries,
          textures: gl.info.memory.textures,
        };
      },
    };
    return () => { delete win.__DUNE_ACADEMY__; };
  }, [view, labels, chrome, ready, goView, toggleChromeForCapture]);

  const camera = useMemo(() => ({
    position: [...DOME_CAMERA.exterior.position] as [number, number, number],
    fov: DOME_CAMERA.exterior.fov,
    near: 0.08,
    far: 1100,
  }), []);

  const viewLabel = ACADEMY_CONTENT.views[view].label;
  const content = ACADEMY_CONTENT;

  return (
    <div className="dune-academy">
      <div className={`app view-${view} ${ready ? 'is-ready' : ''} ${chrome ? '' : 'capture-clean'} ${reducedMotion ? 'reduced-motion' : ''}`}>
        <div
          className="canvas-wrap"
          role="img"
          aria-label={`${content.identity.name}，${viewLabel}视图。${content.sceneDescription}`}
        >
          {webgl ? (
            <SceneErrorBoundary>
              <Canvas
                shadows
                dpr={[1, 1.5]}
                camera={camera}
                gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }}
                onCreated={({ gl }) => {
                  glRef.current = gl;
                  gl.toneMapping = THREE.ACESFilmicToneMapping;
                  gl.toneMappingExposure = 1.06;
                  gl.outputColorSpace = THREE.SRGBColorSpace;
                  gl.shadowMap.enabled = true;
                  gl.shadowMap.type = THREE.PCFShadowMap;
                  setReady(true);
                  academyWindow().__DUNE_ACADEMY_READY__ = true;
                }}
              >
                <Suspense fallback={null}>
                  <WhiteboxScene view={view} labels={labels} reducedMotion={reducedMotion} onActivate={onNavigate} />
                </Suspense>
              </Canvas>
            </SceneErrorBoundary>
          ) : (
            <div className="webgl-fallback">
              <span className="eyebrow">{content.fallback.eyebrow}</span>
              <h1>{content.fallback.title}</h1>
              <p>{content.fallback.body}</p>
            </div>
          )}
        </div>
        <div className="vignette" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />

        {!ready && webgl && (
          <div className="loader"><span className="loader-orb" /><p>{content.loader}</p></div>
        )}

        {chrome && (
          <>
            <header className="hud hud-top">
              <div className="brand-line">
                <span className="brand-mark" aria-hidden="true" />
                <span>{content.identity.organization}</span>
                <span className="slash">{content.identity.separator}</span>
                <span className="academy">{content.identity.name}</span>
              </div>
              <nav className="academy-primary-nav" aria-label={content.navigation.ariaLabel}>
                {content.navigation.items.map((item) => (
                  <button
                    key={item.destination}
                    type="button"
                    className="academy-nav-item"
                    data-academy-destination={item.destination}
                    onClick={() => onNavigate(item.destination)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="phase-chip"><i aria-hidden="true" />{content.previewBadge.label} <span>{content.previewBadge.en}</span></div>
            </header>

            <section className="hud brief" aria-label="场景说明">
              <div className="eyebrow"><i aria-hidden="true" />{content.hero.eyebrow}</div>
              <h1>{content.hero.title}</h1>
              <p>
                <strong>{content.hero.leadEmphasis}</strong>{content.hero.leadRest}<br />
                <span className="brief-note">{content.hero.notes[0]}<br />{content.hero.notes[1]}</span>
              </p>
            </section>

            <div className="hud dock" role="toolbar" aria-label="视图控制">
              <div className="seg" aria-label="视图">
                <button
                  type="button"
                  className={view === 'exterior' ? 'is-on' : ''}
                  onClick={goExterior}
                  aria-pressed={view === 'exterior'}
                >
                  <span>{content.views.exterior.label}</span><kbd>{content.views.exterior.shortcut}</kbd>
                </button>
                <button
                  type="button"
                  className={view === 'interior' ? 'is-on' : ''}
                  onClick={goInterior}
                  aria-pressed={view === 'interior'}
                >
                  <span>{content.views.interior.label}</span><kbd>{content.views.interior.shortcut}</kbd>
                </button>
              </div>
              <span className="dock-sep" aria-hidden="true" />
              <button
                type="button"
                className={`toggle ${labels ? 'is-on' : ''}`}
                onClick={toggleLabels}
                aria-pressed={labels}
              >
                <i aria-hidden="true" /><span>{content.labelToggle.label}</span><kbd>{content.labelToggle.shortcut}</kbd>
              </button>
              <span className="orbit-tip">{content.tips.drag}</span>
            </div>

            <div className="hud meta">
              {content.meta.map((item, index) => (
                <React.Fragment key={item}>
                  {index > 0 && ' / '}
                  {item}
                </React.Fragment>
              ))}
            </div>
            <div className="hud corner corner-tl" aria-hidden="true" />
            <div className="hud corner corner-br" aria-hidden="true" />
          </>
        )}
      </div>
    </div>
  );
}
