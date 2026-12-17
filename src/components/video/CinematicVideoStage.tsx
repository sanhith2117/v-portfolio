import { useEffect, useRef, useState } from 'react';
import { SCENE_MEDIA_MANIFEST, type SceneId, type SceneMediaSpec } from '../../config/assets';
import { useExperience, type QualityTier } from '../../context/ExperienceContext';

const ORDERED_SCENES: readonly SceneId[] = [
  'seed',
  'cell',
  'root',
  'phenopredict',
  'garuda',
  'sherlock',
  'signalrelay',
  'atoms',
  'rebirth',
];

function resolveVideoSrc(
  spec: SceneMediaSpec,
  qualityTier: QualityTier,
  isMobileViewport: boolean,
  saveData: boolean,
  reducedMotion: boolean
): string | null {
  if (reducedMotion || saveData || qualityTier === 'LOW') {
    return null;
  }
  if (qualityTier === 'MEDIUM' || isMobileViewport) {
    return spec.videoCompact ?? spec.videoHigh;
  }
  return spec.videoHigh ?? spec.videoCompact;
}

function WorldMediaLayer({
  spec,
  isActive,
  shouldPreload,
  qualityTier,
  isMobileViewport,
  saveData,
  prefersReducedMotion,
  timeScale,
  pointerOffset,
}: {
  spec: SceneMediaSpec;
  isActive: boolean;
  shouldPreload: boolean;
  qualityTier: QualityTier;
  isMobileViewport: boolean;
  saveData: boolean;
  prefersReducedMotion: boolean;
  timeScale: number;
  pointerOffset: { x: number; y: number };
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const src = resolveVideoSrc(
    spec,
    qualityTier,
    isMobileViewport,
    saveData,
    prefersReducedMotion
  );

  useEffect(() => {
    setVideoFailed(false);
    setVideoReady(false);
  }, [src]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !src || videoFailed) return;

    vid.defaultPlaybackRate = spec.playbackRate;
    vid.playbackRate = spec.playbackRate * timeScale;

    if (isActive && !prefersReducedMotion) {
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setAutoplayBlocked(true);
        });
      }
    } else {
      vid.pause();
    }
  }, [isActive, src, videoFailed, spec.playbackRate, timeScale, prefersReducedMotion]);

  // Lightweight requestVideoFrameCallback synchronization when supported
  useEffect(() => {
    const vid = videoRef.current as (HTMLVideoElement & {
      requestVideoFrameCallback?: (cb: () => void) => number;
      cancelVideoFrameCallback?: (id: number) => void;
    }) | null;
    if (!vid || !isActive || prefersReducedMotion || !vid.requestVideoFrameCallback) return;

    let handle = 0;
    const onFrame = () => {
      if (!videoReady) setVideoReady(true);
      handle = vid.requestVideoFrameCallback!(onFrame);
    };
    handle = vid.requestVideoFrameCallback(onFrame);
    return () => {
      if (handle && vid.cancelVideoFrameCallback) {
        vid.cancelVideoFrameCallback(handle);
      }
    };
  }, [isActive, prefersReducedMotion, videoReady]);

  const objectPosition = isMobileViewport ? spec.focalMobile : spec.focalDesktop;
  const parallaxX = prefersReducedMotion ? 0 : -pointerOffset.x * (isMobileViewport ? 4 : 14);
  const parallaxY = prefersReducedMotion ? 0 : -pointerOffset.y * (isMobileViewport ? 3 : 10);

  return (
    <div
      className={`world-stage-layer ${isActive ? 'is-active' : ''}`}
      data-scene-layer={spec.sceneId}
      aria-hidden="true"
    >
      <div
        className="world-parallax-frame"
        style={{
          transform: `translate3d(${parallaxX.toFixed(1)}px, ${parallaxY.toFixed(1)}px, 0) scale(${
            isActive ? 1.03 : 1.07
          })`,
        }}
      >
        <img
          src={spec.poster}
          alt=""
          className={`world-poster-media ${
            !prefersReducedMotion && isActive ? 'has-ken-burns' : ''
          }`}
          style={{ objectPosition }}
          loading={isActive || shouldPreload ? 'eager' : 'lazy'}
          decoding="async"
        />

        {src && !videoFailed && !autoplayBlocked && (
          <video
            ref={videoRef}
            className={`world-video-media ${videoReady ? 'is-ready' : ''}`}
            src={src}
            poster={spec.poster}
            preload={isActive ? 'auto' : shouldPreload ? 'metadata' : 'none'}
            muted
            loop
            playsInline
            disablePictureInPicture
            style={{
              objectPosition,
              mixBlendMode: spec.mediaBlendMode,
              opacity: videoReady ? spec.blendOpacity : 0,
            }}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          />
        )}
      </div>

      <div className={`world-color-grade world-grade-${spec.sceneId}`} />
      <div className="world-legibility-scrim" />
    </div>
  );
}

/**
 * Adaptive single-viewport cinematic media stage:
 * - Preloads active + immediate neighbor worlds only
 * - Pauses inactive scene videos immediately
 * - Crossfades worlds cleanly via GPU opacity & transforms in both scroll directions
 */
export function CinematicVideoStage() {
  const {
    activeSceneId,
    activeSceneOverride,
    qualityTier,
    saveDataPreferred,
    prefersReducedMotion,
    isProjectIndexOpen,
    sceneTimeScale,
  } = useExperience();

  const effectiveSceneId: SceneId = activeSceneOverride ?? activeSceneId;
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const pendingPointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isMobileViewport) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pendingPointer.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pendingPointer.current.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          setPointerOffset({
            x: pendingPointer.current.x,
            y: pendingPointer.current.y,
          });
        });
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [prefersReducedMotion, isMobileViewport]);

  const activeIdx = Math.max(0, ORDERED_SCENES.indexOf(effectiveSceneId));

  // Mount active + adjacent scenes (releasing distant heavy video decoders safely)
  const visibleWindow = new Set<SceneId>();
  visibleWindow.add(ORDERED_SCENES[activeIdx]);
  if (activeIdx > 0) visibleWindow.add(ORDERED_SCENES[activeIdx - 1]);
  if (activeIdx + 1 < ORDERED_SCENES.length) visibleWindow.add(ORDERED_SCENES[activeIdx + 1]);

  return (
    <div
      className={`video-universe-shell ${isProjectIndexOpen ? 'is-dimmed' : ''}`}
      data-active-world={effectiveSceneId}
      aria-hidden="true"
    >
      {ORDERED_SCENES.filter((id) => visibleWindow.has(id)).map((id) => {
        const spec = SCENE_MEDIA_MANIFEST[id];
        const isActive = id === effectiveSceneId;
        const shouldPreload = !isActive;

        return (
          <WorldMediaLayer
            key={id}
            spec={spec}
            isActive={isActive}
            shouldPreload={shouldPreload}
            qualityTier={qualityTier}
            isMobileViewport={isMobileViewport}
            saveData={saveDataPreferred}
            prefersReducedMotion={prefersReducedMotion}
            timeScale={sceneTimeScale}
            pointerOffset={pointerOffset}
          />
        );
      })}
    </div>
  );
}
