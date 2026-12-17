import { useEffect, useRef } from 'react';
import { type SceneId } from '../../config/assets';
import { useExperience } from '../../context/ExperienceContext';

interface AtmosphericParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
}

interface ShellItem {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  life: number;
}

function getWorldParticlePalette(sceneId: SceneId): string[] {
  switch (sceneId) {
    case 'seed':
      return ['#eef6ff', '#c9e4ff', '#ff9442'];
    case 'cell':
    case 'root':
      return ['#5CF2B0', '#89BDA5', '#d9fff0'];
    case 'phenopredict':
      return ['#fff199', '#ff94c8', '#b8ff9e'];
    case 'garuda':
      return ['#f5be5b', '#ff8c2e', '#ffe9b8'];
    case 'sherlock':
      return ['#48d9ff', '#FF7A66', '#a8ebff'];
    case 'signalrelay':
      return ['#5ae6ff', '#b294ff', '#ffffff'];
    case 'atoms':
      return ['#5CF2B0', '#d7e9f7', '#8ef5d4'];
    case 'rebirth':
    default:
      return ['#ffd27d', '#5CF2B0', '#fff4da'];
  }
}

/**
 * Lightweight 2D Canvas atmospheric & transition overlay engine:
 * Renders snow & firing FX on HOME, sunlit pollen/petals/butterflies in PHENOPREDICT,
 * forged sparks in GARUDA, cyber lattice streaks in SHERLOCK/SIGNALRELAY, and sunrise motes in FINALE.
 */
export function AtmosphericCanvasOverlay() {
  const {
    activeSceneId,
    activeSceneOverride,
    qualityTier,
    prefersReducedMotion,
    sceneTimeScale,
  } = useExperience();

  const effectiveSceneId: SceneId = activeSceneOverride ?? activeSceneId;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<SceneId>(effectiveSceneId);
  const timeScaleRef = useRef(sceneTimeScale);

  useEffect(() => {
    sceneRef.current = effectiveSceneId;
  }, [effectiveSceneId]);

  useEffect(() => {
    timeScaleRef.current = sceneTimeScale;
  }, [sceneTimeScale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion || qualityTier === 'LOW') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = qualityTier === 'HIGH' ? 88 : 48;
    const particles: AtmosphericParticle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 40,
        vy: 12 + Math.random() * 28,
        size: 1.4 + Math.random() * 2.8,
        alpha: 0.28 + Math.random() * 0.58,
        phase: Math.random() * Math.PI * 2,
        color: '#ffffff',
      });
    }

    // Firing FX state for Battle Royale hero
    let fireCooldown = 2.0;
    let flashAlpha = 0;
    let tracerProgress = -1;
    let tracerStartX = 0;
    let tracerStartY = 0;
    let tracerEndX = 0;
    let tracerEndY = 0;
    const shells: ShellItem[] = [
      { active: false, x: 0, y: 0, vx: 0, vy: 0, rot: 0, life: 0 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, rot: 0, life: 0 },
      { active: false, x: 0, y: 0, vx: 0, vy: 0, rot: 0, life: 0 },
    ];
    let shellIdx = 0;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let cachedScene: SceneId | null = null;
    let palette = getWorldParticlePalette(sceneRef.current);

    const tick = (now: number) => {
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const dt = rawDt * timeScaleRef.current;
      elapsed += dt;

      const curScene = sceneRef.current;
      if (cachedScene !== curScene) {
        cachedScene = curScene;
        palette = getWorldParticlePalette(curScene);
        for (let i = 0; i < particles.length; i++) {
          particles[i].color = palette[i % palette.length];
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Update & draw world-specific ambient particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += dt * 1.8;

        if (curScene === 'seed') {
          // Wind-blown snow streaks & orange embers
          const isEmber = i % 5 === 0;
          if (isEmber) {
            p.x += (38 + Math.sin(p.phase) * 16) * dt;
            p.y -= (42 + p.size * 10) * dt;
          } else {
            p.x += (115 + p.size * 30) * dt;
            p.y += (55 + p.size * 18) * dt;
          }
        } else if (curScene === 'phenopredict') {
          // Floating sunlit golden pollen + petal sway + butterfly flickers
          p.x += (22 + Math.sin(p.phase * 1.2) * 26) * dt;
          p.y += (Math.cos(p.phase * 0.9) * 14 - 8) * dt;
        } else if (curScene === 'garuda') {
          // Rising molten gold sparks
          p.x += Math.sin(p.phase * 1.6) * 22 * dt;
          p.y -= (34 + p.size * 12) * dt;
        } else if (curScene === 'sherlock' || curScene === 'signalrelay') {
          // Crisp horizontal digital telemetry drift
          p.x += (i % 2 === 0 ? 52 : -44) * dt;
          p.y += Math.sin(p.phase) * 10 * dt;
        } else {
          // Serene rising emerald/gold atmosphere
          p.x += Math.sin(p.phase) * 14 * dt;
          p.y -= (14 + p.size * 4) * dt;
        }

        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;
        if (p.y > height + 24) p.y = -24;
        if (p.y < -24) p.y = height + 24;

        ctx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.phase));
        ctx.fillStyle = p.color;

        if (curScene === 'seed' && i % 5 !== 0) {
          // Diagonal wind snow streak
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(0.42);
          ctx.fillRect(-p.size * 2.2, -0.7, p.size * 4.4, 1.4);
          ctx.restore();
        } else if (curScene === 'phenopredict' && i % 9 === 0) {
          // Subtle butterfly wing flap silhouette
          const flap = Math.abs(Math.sin(elapsed * 7 + p.phase));
          const span = (4.5 + p.size * 1.5) * (0.35 + flap * 0.65);
          ctx.beginPath();
          ctx.ellipse(p.x - span * 0.45, p.y, span * 0.55, p.size * 1.35, -0.3, 0, Math.PI * 2);
          ctx.ellipse(p.x + span * 0.45, p.y, span * 0.55, p.size * 1.35, 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else if (curScene === 'sherlock' || curScene === 'signalrelay') {
          ctx.fillRect(p.x, p.y, p.size * 2.2, 1.6);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Battle Royale Occasional Muzzle Flash, Ballistic Tracer & Shell Casings
      if (curScene === 'seed') {
        fireCooldown -= dt;
        if (fireCooldown <= 0) {
          fireCooldown = 4.2 + Math.random() * 2.6;
          flashAlpha = 1;
          const isMobile = width < 768;
          tracerStartX = isMobile ? width * 0.46 : width * 0.72;
          tracerStartY = isMobile ? height * 0.38 : height * 0.54;
          tracerEndX = width * 0.14;
          tracerEndY = height * (0.36 + (Math.random() - 0.5) * 0.12);
          tracerProgress = 0;

          const sh = shells[shellIdx % shells.length];
          shellIdx++;
          sh.active = true;
          sh.x = tracerStartX + 18;
          sh.y = tracerStartY - 8;
          sh.vx = 95 + Math.random() * 55;
          sh.vy = -120 - Math.random() * 45;
          sh.rot = 0;
          sh.life = 0;
        }

        if (flashAlpha > 0.02) {
          flashAlpha *= Math.exp(-18 * dt);
          ctx.globalAlpha = flashAlpha * 0.92;
          const grad = ctx.createRadialGradient(
            tracerStartX,
            tracerStartY,
            2,
            tracerStartX,
            tracerStartY,
            78
          );
          grad.addColorStop(0, '#fff7dc');
          grad.addColorStop(0.28, 'rgba(255, 166, 68, 0.78)');
          grad.addColorStop(1, 'rgba(255, 120, 40, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(tracerStartX, tracerStartY, 78, 0, Math.PI * 2);
          ctx.fill();
        }

        if (tracerProgress >= 0) {
          tracerProgress += dt * 4.8;
          if (tracerProgress >= 1) {
            tracerProgress = -1;
          } else {
            const curX = tracerStartX + (tracerEndX - tracerStartX) * tracerProgress;
            const curY = tracerStartY + (tracerEndY - tracerStartY) * tracerProgress;
            const tailX = tracerStartX + (tracerEndX - tracerStartX) * Math.max(0, tracerProgress - 0.18);
            const tailY = tracerStartY + (tracerEndY - tracerStartY) * Math.max(0, tracerProgress - 0.18);

            ctx.globalAlpha = 0.9;
            ctx.strokeStyle = '#ffdf92';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(curX, curY);
            ctx.stroke();
          }
        }

        for (let s = 0; s < shells.length; s++) {
          const sh = shells[s];
          if (!sh.active) continue;
          sh.life += dt;
          sh.vy += 420 * dt;
          sh.x += sh.vx * dt;
          sh.y += sh.vy * dt;
          sh.rot += 16 * dt;
          if (sh.life > 1.3 || sh.y > height + 20) {
            sh.active = false;
            continue;
          }
          ctx.globalAlpha = Math.max(0, 1 - sh.life / 1.3);
          ctx.save();
          ctx.translate(sh.x, sh.y);
          ctx.rotate(sh.rot);
          ctx.fillStyle = '#e6b865';
          ctx.fillRect(-4, -1.5, 8, 3);
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, qualityTier]);

  if (prefersReducedMotion || qualityTier === 'LOW') {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="atmospheric-canvas-overlay"
      aria-hidden="true"
    />
  );
}
