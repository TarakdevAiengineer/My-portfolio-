import { useEffect, useRef } from 'react';

interface BokehParticle {
  x: number; // normalized [0, 1]
  y: number; // normalized offset from center [-0.5, 0.5]
  layer: 0 | 1 | 2; // 0 = soft background bokeh, 1 = mid motes, 2 = crisp foreground sparks
  depth: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  color: string;
}

interface AcousticRipple {
  nx: number;
  age: number;
  strength: number;
}

interface SilkRibbon {
  depth: number; // 0.1 = far back, 1.0 = front caustic core
  kGaussian: number;
  bassWeight: number;
  midWeight: number;
  sibilanceWeight: number;
  freqBass: number;
  freqMid: number;
  freqHigh: number;
  speedBass: number;
  speedMid: number;
  speedHigh: number;
  phase: number;
  ampScale: number;
  sign: number;
  parallaxScale: number;
  yOffsetNorm: number;
  thicknessRatio: number;
  sheetTop: string;
  sheetMid: string;
  ridgeColor: string;
  ridgeWidth: number;
  chromaticDispersion: boolean;
}

const SILK_RIBBONS: SilkRibbon[] = [
  // 1. Far-back midnight indigo volumetric fold
  {
    depth: 0.12,
    kGaussian: 11.5,
    bassWeight: 0.95,
    midWeight: 0.35,
    sibilanceWeight: 0.08,
    freqBass: 1.4,
    freqMid: 3.1,
    freqHigh: 6.8,
    speedBass: 0.95,
    speedMid: -1.6,
    speedHigh: 2.8,
    phase: 0.35,
    ampScale: 1.18,
    sign: 1,
    parallaxScale: 0.35,
    yOffsetNorm: -0.025,
    thicknessRatio: 0.58,
    sheetTop: 'rgba(30, 27, 75, 0.42)',
    sheetMid: 'rgba(124, 58, 237, 0.16)',
    ridgeColor: 'rgba(124, 58, 237, 0.32)',
    ridgeWidth: 1.5,
    chromaticDispersion: false,
  },
  // 2. Back royal violet silk sheet
  {
    depth: 0.28,
    kGaussian: 13.0,
    bassWeight: 0.85,
    midWeight: 0.52,
    sibilanceWeight: 0.14,
    freqBass: 1.8,
    freqMid: 4.0,
    freqHigh: 8.6,
    speedBass: -1.15,
    speedMid: 2.05,
    speedHigh: -3.5,
    phase: 1.85,
    ampScale: 1.04,
    sign: -1,
    parallaxScale: 0.5,
    yOffsetNorm: 0.012,
    thicknessRatio: 0.52,
    sheetTop: 'rgba(124, 58, 237, 0.28)',
    sheetMid: 'rgba(37, 99, 235, 0.12)',
    ridgeColor: 'rgba(139, 92, 246, 0.44)',
    ridgeWidth: 1.35,
    chromaticDispersion: false,
  },
  // 3. Mid-back deep sapphire vocal body
  {
    depth: 0.45,
    kGaussian: 14.2,
    bassWeight: 0.7,
    midWeight: 0.72,
    sibilanceWeight: 0.22,
    freqBass: 2.2,
    freqMid: 4.9,
    freqHigh: 10.8,
    speedBass: 1.45,
    speedMid: -2.45,
    speedHigh: 4.4,
    phase: 3.1,
    ampScale: 0.94,
    sign: 1,
    parallaxScale: 0.65,
    yOffsetNorm: -0.008,
    thicknessRatio: 0.48,
    sheetTop: 'rgba(37, 99, 235, 0.34)',
    sheetMid: 'rgba(6, 182, 212, 0.12)',
    ridgeColor: 'rgba(59, 130, 246, 0.62)',
    ridgeWidth: 1.3,
    chromaticDispersion: true,
  },
  // 4. Mid acoustic formant silk ribbon (sapphire -> electric cyan)
  {
    depth: 0.62,
    kGaussian: 15.5,
    bassWeight: 0.56,
    midWeight: 0.88,
    sibilanceWeight: 0.34,
    freqBass: 2.6,
    freqMid: 5.8,
    freqHigh: 13.2,
    speedBass: -1.75,
    speedMid: 2.85,
    speedHigh: -5.4,
    phase: 4.6,
    ampScale: 0.84,
    sign: -1,
    parallaxScale: 0.82,
    yOffsetNorm: 0.004,
    thicknessRatio: 0.44,
    sheetTop: 'rgba(6, 182, 212, 0.34)',
    sheetMid: 'rgba(37, 99, 235, 0.11)',
    ridgeColor: 'rgba(34, 211, 238, 0.78)',
    ridgeWidth: 1.2,
    chromaticDispersion: true,
  },
  // 5. Mid-front electric cyan harmonic veil
  {
    depth: 0.78,
    kGaussian: 16.8,
    bassWeight: 0.42,
    midWeight: 0.94,
    sibilanceWeight: 0.48,
    freqBass: 3.1,
    freqMid: 6.9,
    freqHigh: 15.8,
    speedBass: 2.05,
    speedMid: -3.45,
    speedHigh: 6.6,
    phase: 1.15,
    ampScale: 0.7,
    sign: 1,
    parallaxScale: 0.98,
    yOffsetNorm: 0,
    thicknessRatio: 0.38,
    sheetTop: 'rgba(6, 182, 212, 0.38)',
    sheetMid: 'rgba(56, 189, 248, 0.12)',
    ridgeColor: 'rgba(103, 232, 249, 0.88)',
    ridgeWidth: 1.1,
    chromaticDispersion: true,
  },
  // 6. Front high-clarity cyan-white acoustic silk
  {
    depth: 0.9,
    kGaussian: 18.2,
    bassWeight: 0.3,
    midWeight: 0.84,
    sibilanceWeight: 0.65,
    freqBass: 3.5,
    freqMid: 8.1,
    freqHigh: 18.5,
    speedBass: -2.3,
    speedMid: 4.1,
    speedHigh: -7.8,
    phase: 2.75,
    ampScale: 0.54,
    sign: -1,
    parallaxScale: 1.15,
    yOffsetNorm: 0,
    thicknessRatio: 0.32,
    sheetTop: 'rgba(125, 211, 252, 0.32)',
    sheetMid: 'rgba(6, 182, 212, 0.08)',
    ridgeColor: 'rgba(224, 242, 254, 0.92)',
    ridgeWidth: 1.0,
    chromaticDispersion: false,
  },
  // 7. Inner incandescent ice-white caustic core sheet
  {
    depth: 1.0,
    kGaussian: 20.5,
    bassWeight: 0.24,
    midWeight: 0.68,
    sibilanceWeight: 0.82,
    freqBass: 2.9,
    freqMid: 7.4,
    freqHigh: 21.4,
    speedBass: 2.55,
    speedMid: -4.6,
    speedHigh: 9.2,
    phase: 5.3,
    ampScale: 0.38,
    sign: 1,
    parallaxScale: 1.3,
    yOffsetNorm: 0,
    thicknessRatio: 0.24,
    sheetTop: 'rgba(240, 249, 255, 0.28)',
    sheetMid: 'rgba(34, 211, 238, 0.06)',
    ridgeColor: 'rgba(240, 249, 255, 0.98)',
    ridgeWidth: 0.95,
    chromaticDispersion: false,
  },
];

function createBokehParticles(): BokehParticle[] {
  const particles: BokehParticle[] = [];
  const layerCounts: Array<{ layer: 0 | 1 | 2; count: number }> = [
    { layer: 0, count: 14 }, // Soft blurred background bokeh orbs
    { layer: 1, count: 16 }, // Mid-plane drifting motes
    { layer: 2, count: 12 }, // Razor-sharp foreground sparks
  ];

  const paletteByLayer: Record<0 | 1 | 2, string[]> = {
    0: ['124, 58, 237', '37, 99, 235', '6, 182, 212'],
    1: ['6, 182, 212', '56, 189, 248', '192, 132, 252'],
    2: ['240, 249, 255', '103, 232, 249', '224, 242, 254'],
  };

  let idx = 0;
  for (const { layer, count } of layerCounts) {
    const colors = paletteByLayer[layer];
    for (let i = 0; i < count; i++) {
      idx++;
      const seedA = ((idx * 53) % 100) / 100;
      const seedB = ((idx * 37) % 100) / 100;
      const seedC = ((idx * 71) % 100) / 100;

      const depth =
        layer === 0
          ? 0.18 + seedA * 0.22
          : layer === 1
            ? 0.45 + seedA * 0.28
            : 0.78 + seedA * 0.22;

      const baseVx = (0.005 + depth * 0.011) * (idx % 2 === 0 ? 1 : -1);
      const baseVy = (seedB - 0.5) * (0.007 + depth * 0.009);
      const radius =
        layer === 0
          ? 4.6 + seedC * 4.8
          : layer === 1
            ? 1.7 + seedC * 1.5
            : 0.75 + seedC * 0.75;

      particles.push({
        x: (i + 0.35 + seedB * 0.3) / count,
        y: (seedA - 0.5) * (layer === 0 ? 0.76 : layer === 1 ? 0.62 : 0.52),
        layer,
        depth,
        baseVx,
        baseVy,
        vx: baseVx,
        vy: baseVy,
        radius,
        phase: idx * 0.89,
        color: colors[i % colors.length],
      });
    }
  }

  return particles;
}

// Trace a silky quadratic-midpoint curve through sample points
function traceSmoothCurve(
  ctx: CanvasRenderingContext2D,
  xs: Float32Array,
  ys: Float32Array,
  count: number,
  reverse = false,
) {
  if (!reverse) {
    ctx.moveTo(xs[0], ys[0]);
    for (let i = 1; i < count - 1; i++) {
      const midX = (xs[i] + xs[i + 1]) * 0.5;
      const midY = (ys[i] + ys[i + 1]) * 0.5;
      ctx.quadraticCurveTo(xs[i], ys[i], midX, midY);
    }
    ctx.lineTo(xs[count - 1], ys[count - 1]);
  } else {
    ctx.lineTo(xs[count - 1], ys[count - 1]);
    for (let i = count - 2; i > 0; i--) {
      const midX = (xs[i] + xs[i - 1]) * 0.5;
      const midY = (ys[i] + ys[i - 1]) * 0.5;
      ctx.quadraticCurveTo(xs[i], ys[i], midX, midY);
    }
    ctx.lineTo(xs[0], ys[0]);
  }
}

export function VoiceFrequencyVisualizer() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    // Offscreen reflection canvas for real-time mirrored obsidian glass reflection
    const reflectCanvas = document.createElement('canvas');
    const reflectCtx = reflectCanvas.getContext('2d');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || 420;
    let height = container.clientHeight || 280;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Half-resolution reflection surface for soft optical mirror diffusion at 60fps
      reflectCanvas.width = Math.max(2, Math.floor(width * 0.55));
      reflectCanvas.height = Math.max(2, Math.floor(height * 0.55));
    };

    resizeCanvas();

    const particles = createBokehParticles();
    const ripples: AcousticRipple[] = [];

    // Deterministic pseudo-random generator for organic non-repeating speech timing
    let rngSeed = 133742;
    const nextRand = () => {
      rngSeed = (rngSeed * 1664525 + 1013904223) >>> 0;
      return rngSeed / 4294967296;
    };

    // Procedural Human Speech Syllable & Breath State Machine
    let inBreathPause = false;
    let phaseTimer = 0;
    let phraseDuration = 2.4;
    let breathDuration = 0.62;
    let syllableTimer = 0;
    let nextSyllableDelay = 0.18;
    let syllableEnergy = 0.72;
    let sibilanceBurst = 0.25;
    let phraseIntensity = 0.88;

    // Spring-damper physical acoustic channels
    const spring = {
      bass: 0.35,
      bassVel: 0,
      mid: 0.42,
      midVel: 0,
      sibilance: 0.2,
      sibilanceVel: 0,
      aura: 0.35,
      auraVel: 0,
    };

    const stepSpring = (
      val: number,
      vel: number,
      target: number,
      stiffness: number,
      damping: number,
      dt: number,
    ) => {
      const accel = (target - val) * stiffness - vel * damping;
      const nextVel = vel + accel * dt;
      const nextVal = Math.max(0, val + nextVel * dt);
      return [nextVal, nextVel] as const;
    };

    // Interactive 3D parallax & touch state
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;
    let lastMoveRippleTime = 0;

    let isVisible = true;
    let rafId: number | null = null;
    let lastTimestamp = performance.now();
    let elapsed = 0;

    // Pre-allocated typed arrays for zero per-frame GC allocation
    const MAX_SAMPLES = 128;
    const xs = new Float32Array(MAX_SAMPLES + 1);
    const upperYs = new Float32Array(MAX_SAMPLES + 1);
    const lowerYs = new Float32Array(MAX_SAMPLES + 1);

    const updateSpeechEngine = (dt: number) => {
      phaseTimer += dt;

      if (inBreathPause) {
        // Quiet breath interval (0.4s - 0.9s) where ribbons settle into shimmering tension filament
        syllableEnergy *= Math.exp(-dt * 5.2);
        sibilanceBurst *= Math.exp(-dt * 8.5);

        if (phaseTimer >= breathDuration) {
          inBreathPause = false;
          phaseTimer = 0;
          phraseDuration = 1.7 + nextRand() * 1.9;
          phraseIntensity = 0.72 + nextRand() * 0.36;
          syllableTimer = 0;
          nextSyllableDelay = 0.05;
        }
      } else {
        // Active spoken phrase with natural syllables: fast attack, smooth exponential decay
        syllableTimer += dt;
        syllableEnergy *= Math.exp(-dt * 4.4);
        sibilanceBurst *= Math.exp(-dt * 11.0);

        if (syllableTimer >= nextSyllableDelay) {
          syllableTimer = 0;
          nextSyllableDelay = 0.13 + nextRand() * 0.21;

          // Stressed vs unstressed syllable variation
          const isStressed = nextRand() > 0.42;
          const burst = (isStressed ? 0.72 + nextRand() * 0.34 : 0.32 + nextRand() * 0.34) * phraseIntensity;
          syllableEnergy = Math.max(syllableEnergy, burst);

          // Occasional consonant / sibilance shimmer along the crest
          if (nextRand() > 0.35) {
            sibilanceBurst = Math.max(sibilanceBurst, 0.35 + nextRand() * 0.75);
          }

          // Surge particles gently outward when a strong vocal peak hits
          if (burst > 0.74) {
            const surge = (burst - 0.55) * 0.095;
            for (let i = 0; i < particles.length; i++) {
              const p = particles[i];
              const dx = p.x - 0.5;
              const dy = p.y;
              const dist = Math.hypot(dx, dy) + 0.08;
              const factor = surge * (0.45 + p.depth * 0.95);
              p.vx += (dx / dist) * factor;
              p.vy += (dy / dist) * factor * 0.75;
            }
          }
        }

        if (phaseTimer >= phraseDuration) {
          inBreathPause = true;
          phaseTimer = 0;
          breathDuration = 0.42 + nextRand() * 0.48;
        }
      }

      // Compute acoustic ripple energy boost from touch/cursor interaction
      let rippleBoost = 0;
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age > 1.35) {
          ripples.splice(i, 1);
        } else {
          rippleBoost += Math.exp(-ripples[i].age * 3.1) * ripples[i].strength;
        }
      }

      const targetBass = inBreathPause
        ? 0.045 + rippleBoost * 0.32
        : Math.min(1.25, 0.18 + syllableEnergy * 0.78 + rippleBoost * 0.36);

      const targetMid = inBreathPause
        ? 0.035 + rippleBoost * 0.42
        : Math.min(1.3, 0.12 + syllableEnergy * 0.95 + rippleBoost * 0.45);

      const targetSibilance = inBreathPause
        ? 0.02 + rippleBoost * 0.3
        : Math.min(1.25, 0.08 + sibilanceBurst * 0.85 + rippleBoost * 0.4);

      const targetAura = Math.min(1.2, targetBass * 0.65 + targetMid * 0.45);

      [spring.bass, spring.bassVel] = stepSpring(
        spring.bass,
        spring.bassVel,
        targetBass,
        28,
        8.4,
        dt,
      );
      [spring.mid, spring.midVel] = stepSpring(
        spring.mid,
        spring.midVel,
        targetMid,
        62,
        12.4,
        dt,
      );
      [spring.sibilance, spring.sibilanceVel] = stepSpring(
        spring.sibilance,
        spring.sibilanceVel,
        targetSibilance,
        118,
        16.2,
        dt,
      );
      [spring.aura, spring.auraVel] = stepSpring(
        spring.aura,
        spring.auraVel,
        targetAura,
        19,
        7.0,
        dt,
      );
    };

    const drawFrame = (t: number, dt: number) => {
      // Smooth 3D camera parallax interpolation
      const pLerp = Math.min(1, dt * 5.5);
      currentParallaxX += (targetParallaxX - currentParallaxX) * pLerp;
      currentParallaxY += (targetParallaxY - currentParallaxY) * pLerp;

      const centerY = height * 0.46 + currentParallaxY * 5.5;
      const maxAmp = Math.min(height * 0.255, 76);
      const samples = Math.max(74, Math.min(MAX_SAMPLES, Math.floor(width / 4.2)));
      const sampleCount = samples + 1;

      for (let i = 0; i <= samples; i++) {
        xs[i] = (i / samples) * width;
      }

      // ------------------------------------------------------------------
      // 1. OBSIDIAN GLASS CHAMBER BACKDROP (#04070E)
      // ------------------------------------------------------------------
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#04070E';
      ctx.fillRect(0, 0, width, height);

      const focalX = width * (0.5 + currentParallaxX * 0.06);
      const auraScale = 0.72 + spring.aura * 0.55;

      // Outer Ambient Aura: Deep Midnight Indigo (#1e1b4b) & Royal Violet (#7c3aed)
      const outerAuraRadius = Math.max(width, height) * 0.56 * auraScale;
      const outerAura = ctx.createRadialGradient(
        focalX,
        centerY,
        4,
        focalX,
        centerY,
        outerAuraRadius,
      );
      outerAura.addColorStop(0, `rgba(124, 58, 237, ${0.15 + spring.aura * 0.14})`);
      outerAura.addColorStop(0.38, `rgba(30, 27, 75, ${0.32 + spring.aura * 0.16})`);
      outerAura.addColorStop(0.74, `rgba(15, 23, 52, ${0.14 + spring.aura * 0.06})`);
      outerAura.addColorStop(1, 'rgba(4, 7, 14, 0)');
      ctx.fillStyle = outerAura;
      ctx.fillRect(0, 0, width, height);

      // Inner Sapphire / Electric Cyan Acoustic Chamber Bloom
      const innerAuraRadius = Math.max(width * 0.34, 130) * (0.8 + spring.mid * 0.36);
      const innerAura = ctx.createRadialGradient(
        focalX,
        centerY,
        2,
        focalX,
        centerY,
        innerAuraRadius,
      );
      innerAura.addColorStop(0, `rgba(6, 182, 212, ${0.12 + spring.mid * 0.15})`);
      innerAura.addColorStop(0.42, `rgba(37, 99, 235, ${0.1 + spring.bass * 0.1})`);
      innerAura.addColorStop(1, 'rgba(4, 7, 14, 0)');
      ctx.fillStyle = innerAura;
      ctx.fillRect(0, 0, width, height);

      // Subtle Curved Horizon Chamber Glow & Obsidian Glass Floor Plane
      const floorTop = centerY + 4;
      const floorGrad = ctx.createLinearGradient(0, floorTop, 0, height);
      floorGrad.addColorStop(0, `rgba(37, 99, 235, ${0.055 + spring.aura * 0.045})`);
      floorGrad.addColorStop(0.28, `rgba(30, 27, 75, ${0.05 + spring.aura * 0.03})`);
      floorGrad.addColorStop(1, 'rgba(4, 7, 14, 0)');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, floorTop, width, height - floorTop);

      // ------------------------------------------------------------------
      // 2. LAYER 0 SOFT BACKGROUND BOKEH ORBS
      // ------------------------------------------------------------------
      ctx.globalCompositeOperation = 'lighter';
      const drawParticlesForLayer = (targetLayer: 0 | 1 | 2) => {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.layer !== targetLayer) continue;

          if (!prefersReducedMotion) {
            // Smoothly relax surged velocity back to gentle tranquil drift
            const relax = Math.min(1, dt * 2.2);
            p.vx += (p.baseVx - p.vx) * relax;
            p.vy += (p.baseVy - p.vy) * relax;

            p.x += p.vx * dt;
            p.y += p.vy * dt;

            if (p.x > 1.06) p.x = -0.06;
            if (p.x < -0.06) p.x = 1.06;
            if (p.y > 0.44 || p.y < -0.44) {
              p.vy *= -0.85;
              p.baseVy *= -1;
              p.y = Math.max(-0.44, Math.min(0.44, p.y));
            }
          }

          const clampedX = Math.max(0, Math.min(1, p.x));
          const edgeFade = Math.sin(clampedX * Math.PI);
          const twinkle =
            0.48 + 0.52 * Math.sin(t * (1.1 + p.depth * 2.1) + p.phase);

          const parallaxShiftX = currentParallaxX * 18 * p.depth;
          const parallaxShiftY = currentParallaxY * 12 * p.depth;

          const px = p.x * width + parallaxShiftX;
          const py =
            centerY +
            p.y * height * 0.84 +
            Math.sin(t * (0.85 + p.depth) + p.phase) * 4.5 * p.depth +
            parallaxShiftY;

          const baseAlpha =
            targetLayer === 0
              ? 0.14 + spring.aura * 0.08
              : targetLayer === 1
                ? 0.34 + spring.mid * 0.24
                : 0.55 + spring.sibilance * 0.35;

          const alpha = Math.max(0, Math.min(0.95, edgeFade * twinkle * baseAlpha));
          if (alpha < 0.015) continue;

          const haloR =
            targetLayer === 0
              ? p.radius * 2.4
              : targetLayer === 1
                ? p.radius * 2.1
                : p.radius * 2.0;

          const g = ctx.createRadialGradient(px, py, 0, px, py, haloR);
          if (targetLayer === 0) {
            g.addColorStop(0, `rgba(${p.color}, ${alpha})`);
            g.addColorStop(0.55, `rgba(${p.color}, ${alpha * 0.42})`);
            g.addColorStop(1, `rgba(${p.color}, 0)`);
          } else if (targetLayer === 2) {
            g.addColorStop(0, `rgba(${p.color}, ${alpha})`);
            g.addColorStop(0.28, `rgba(${p.color}, ${alpha * 0.65})`);
            g.addColorStop(1, `rgba(${p.color}, 0)`);
          } else {
            g.addColorStop(0, `rgba(${p.color}, ${alpha})`);
            g.addColorStop(0.45, `rgba(${p.color}, ${alpha * 0.35})`);
            g.addColorStop(1, `rgba(${p.color}, 0)`);
          }

          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, haloR, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      drawParticlesForLayer(0);

      // ------------------------------------------------------------------
      // 3. HARMONIC SPECTRUM FILAMENTS (Delicate ultra-thin central needles)
      // ------------------------------------------------------------------
      const filamentCount = 44;
      const filamentEnergy = 0.16 + spring.mid * 0.72 + spring.sibilance * 0.35;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < filamentCount; i++) {
        const nx = 0.2 + (i / (filamentCount - 1)) * 0.6;
        const gaussian = Math.exp(-26 * Math.pow(nx - 0.5, 2));
        if (gaussian < 0.03) continue;

        const harmonic =
          0.35 +
          0.42 * Math.abs(Math.sin(nx * 28 - t * 3.4 + i * 0.42)) +
          0.23 * Math.abs(Math.cos(nx * 54 + t * 6.2));
        const halfLen = maxAmp * 0.62 * gaussian * filamentEnergy * harmonic;
        if (halfLen < 2.5) continue;

        const fx = nx * width + currentParallaxX * 7;
        const fAlpha = Math.min(0.26, (0.06 + spring.mid * 0.16) * gaussian);

        const fGrad = ctx.createLinearGradient(
          fx,
          centerY - halfLen,
          fx,
          centerY + halfLen,
        );
        fGrad.addColorStop(0, 'rgba(6, 182, 212, 0)');
        fGrad.addColorStop(0.5, `rgba(240, 249, 255, ${fAlpha})`);
        fGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');

        ctx.strokeStyle = fGrad;
        ctx.beginPath();
        ctx.moveTo(fx, centerY - halfLen);
        ctx.lineTo(fx, centerY + halfLen);
        ctx.stroke();
      }

      // ------------------------------------------------------------------
      // 4. VOLUMETRIC LIQUID-SILK RIBBONS (7 Stacked 3D-Perspective Sheets)
      //    Rendered to both main canvas AND half-res mirror buffer
      // ------------------------------------------------------------------
      const canReflect = Boolean(reflectCtx);
      const rScaleX = reflectCanvas.width / width;
      const rScaleY = reflectCanvas.height / height;

      if (reflectCtx) {
        reflectCtx.setTransform(1, 0, 0, 1, 0, 0);
        reflectCtx.clearRect(0, 0, reflectCanvas.width, reflectCanvas.height);
        reflectCtx.setTransform(rScaleX, 0, 0, rScaleY, 0, 0);
        reflectCtx.globalCompositeOperation = 'lighter';
      }

      const drawRibbonsToContext = (
        targetCtx: CanvasRenderingContext2D,
        isMirrorPass: boolean,
      ) => {
        const chromaIntensity = Math.max(0, Math.min(1, (spring.mid - 0.38) * 1.45));

        for (let r = 0; r < SILK_RIBBONS.length; r++) {
          const ribbon = SILK_RIBBONS[r];
          const ribbonCenterY =
            centerY +
            ribbon.yOffsetNorm * height +
            currentParallaxY * 8 * ribbon.parallaxScale;
          const centerShift = 0.5 + currentParallaxX * 0.045 * ribbon.parallaxScale;

          for (let i = 0; i <= samples; i++) {
            const nx = i / samples;
            // Strict Gaussian horizontal taper dissolving smoothly into hairline edges
            const gaussian = Math.exp(-ribbon.kGaussian * Math.pow(nx - centerShift, 2));

            // 3 Acoustic Bands: Bass swells + Fluid Mid Formants + Sibilance Micro-Ripples
            const bassWave =
              Math.sin(nx * Math.PI * 2 * ribbon.freqBass + t * ribbon.speedBass + ribbon.phase) *
              spring.bass *
              ribbon.bassWeight;

            const midWave =
              Math.sin(nx * Math.PI * 2 * ribbon.freqMid + t * ribbon.speedMid + ribbon.phase * 1.65) *
              spring.mid *
              ribbon.midWeight;

            const highWave =
              Math.cos(nx * Math.PI * 2 * ribbon.freqHigh + t * ribbon.speedHigh + ribbon.phase * 0.7) *
              spring.sibilance *
              ribbon.sibilanceWeight *
              0.42;

            // Interactive touch/cursor acoustic ripple waves
            let rippleWave = 0;
            for (let k = 0; k < ripples.length; k++) {
              const rp = ripples[k];
              const dist = Math.abs(nx - rp.nx);
              const wavefront = rp.age * 0.58;
              const ringEnv = Math.exp(-Math.pow((dist - wavefront) * 11, 2));
              const decay = Math.exp(-rp.age * 2.6);
              rippleWave +=
                Math.sin((dist - wavefront) * 38) * ringEnv * decay * rp.strength * 0.55;
            }

            // Minimal quiet tension hum during breath pauses so the silk stays alive
            const breathTension =
              Math.sin(nx * Math.PI * 2 * (ribbon.freqMid * 0.65) + t * 1.15 + ribbon.phase) *
              0.032;

            const totalSignal =
              (bassWave + midWave + highWave + rippleWave + breathTension) * ribbon.sign;

            const disp = totalSignal * maxAmp * ribbon.ampScale * gaussian;
            upperYs[i] = ribbonCenterY - disp;
            lowerYs[i] = ribbonCenterY + disp * ribbon.thicknessRatio;
          }

          // Translucent Liquid-Silk Filled Gradient Sheet
          const sheetExtent = Math.max(14, maxAmp * ribbon.ampScale * (0.35 + spring.mid * 0.75));
          const sheetGrad = targetCtx.createLinearGradient(
            0,
            ribbonCenterY - sheetExtent,
            0,
            ribbonCenterY + sheetExtent,
          );
          sheetGrad.addColorStop(0, ribbon.sheetTop);
          sheetGrad.addColorStop(0.5, ribbon.sheetMid);
          sheetGrad.addColorStop(1, 'rgba(4, 7, 14, 0)');

          targetCtx.beginPath();
          traceSmoothCurve(targetCtx, xs, upperYs, sampleCount, false);
          traceSmoothCurve(targetCtx, xs, lowerYs, sampleCount, true);
          targetCtx.closePath();
          targetCtx.fillStyle = sheetGrad;
          targetCtx.fill();

          // Chromatic Violet-Magenta Edge Dispersion (#c084fc) ONLY at high-energy vocal peaks
          if (!isMirrorPass && ribbon.chromaticDispersion && chromaIntensity > 0.04) {
            targetCtx.beginPath();
            targetCtx.moveTo(xs[0], upperYs[0] - 1.4);
            for (let i = 1; i < sampleCount - 1; i++) {
              const midX = (xs[i] + xs[i + 1]) * 0.5;
              const midY = (upperYs[i] + upperYs[i + 1]) * 0.5 - 1.4;
              targetCtx.quadraticCurveTo(xs[i], upperYs[i] - 1.4, midX, midY);
            }
            targetCtx.lineTo(xs[sampleCount - 1], upperYs[sampleCount - 1] - 1.4);
            targetCtx.strokeStyle = `rgba(192, 132, 252, ${chromaIntensity * 0.42})`;
            targetCtx.lineWidth = ribbon.ridgeWidth * 1.15;
            targetCtx.stroke();
          }

          // Razor-Thin Specular Ridge Line
          targetCtx.beginPath();
          traceSmoothCurve(targetCtx, xs, upperYs, sampleCount, false);
          targetCtx.strokeStyle = ribbon.ridgeColor;
          targetCtx.lineWidth = isMirrorPass ? ribbon.ridgeWidth * 1.4 : ribbon.ridgeWidth;
          targetCtx.lineJoin = 'round';
          targetCtx.stroke();
        }
      };

      drawRibbonsToContext(ctx, false);
      if (canReflect && reflectCtx) {
        drawRibbonsToContext(reflectCtx, true);
      }

      // ------------------------------------------------------------------
      // 5. INNER CAUSTIC CORE HORIZON FILAMENT (#f0f9ff)
      // ------------------------------------------------------------------
      const coreShift = 0.5 + currentParallaxX * 0.035;
      const coreIntensity = 0.62 + Math.min(0.38, (spring.mid + spring.sibilance) * 0.32);

      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const nx = i / samples;
        const gaussian = Math.exp(-15 * Math.pow(nx - coreShift, 2));
        const shimmer =
          Math.sin(nx * 44 - t * 8.2) *
          (0.6 + spring.sibilance * 2.8 + spring.mid * 1.2) *
          gaussian;
        const y = centerY + shimmer;
        if (i === 0) ctx.moveTo(xs[i], y);
        else ctx.lineTo(xs[i], y);
      }

      // Soft cyan-white caustic halo along the center axis
      const haloGrad = ctx.createLinearGradient(0, centerY, width, centerY);
      haloGrad.addColorStop(0, 'rgba(6, 182, 212, 0.02)');
      haloGrad.addColorStop(0.2, 'rgba(6, 182, 212, 0.28)');
      haloGrad.addColorStop(0.5, `rgba(240, 249, 255, ${0.52 * coreIntensity})`);
      haloGrad.addColorStop(0.8, 'rgba(6, 182, 212, 0.28)');
      haloGrad.addColorStop(1, 'rgba(6, 182, 212, 0.02)');
      ctx.strokeStyle = haloGrad;
      ctx.lineWidth = 3.8;
      ctx.stroke();

      // Razor-sharp incandescent ice-white core filament
      const filamentGrad = ctx.createLinearGradient(0, centerY, width, centerY);
      filamentGrad.addColorStop(0, 'rgba(6, 182, 212, 0.06)');
      filamentGrad.addColorStop(0.18, 'rgba(56, 189, 248, 0.45)');
      filamentGrad.addColorStop(0.5, `rgba(240, 249, 255, ${0.98 * coreIntensity})`);
      filamentGrad.addColorStop(0.82, 'rgba(56, 189, 248, 0.45)');
      filamentGrad.addColorStop(1, 'rgba(6, 182, 212, 0.06)');
      ctx.strokeStyle = filamentGrad;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      // ------------------------------------------------------------------
      // 6. REAL-TIME MIRRORED OBSIDIAN GLASS FLOOR REFLECTION
      // ------------------------------------------------------------------
      if (canReflect && reflectCtx) {
        // Apply vertical fade-out mask to the offscreen reflection buffer
        reflectCtx.setTransform(1, 0, 0, 1, 0, 0);
        reflectCtx.globalCompositeOperation = 'destination-in';
        const fadeMask = reflectCtx.createLinearGradient(
          0,
          0,
          0,
          reflectCanvas.height,
        );
        fadeMask.addColorStop(0, 'rgba(255, 255, 255, 0)');
        fadeMask.addColorStop(0.42, 'rgba(255, 255, 255, 0.42)');
        fadeMask.addColorStop(0.68, 'rgba(255, 255, 255, 0.14)');
        fadeMask.addColorStop(1, 'rgba(255, 255, 255, 0)');
        reflectCtx.fillStyle = fadeMask;
        reflectCtx.fillRect(0, 0, reflectCanvas.width, reflectCanvas.height);

        // Composite vertically flipped soft reflection beneath the center axis
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.28 + spring.aura * 0.14;
        const mirrorPivotY = centerY + Math.min(height * 0.14, 34);
        ctx.translate(0, mirrorPivotY);
        ctx.scale(1, -0.44);
        ctx.drawImage(
          reflectCanvas,
          0,
          0,
          reflectCanvas.width,
          reflectCanvas.height,
          0,
          -centerY,
          width,
          height,
        );
        ctx.restore();
      }

      // ------------------------------------------------------------------
      // 7. MID-PLANE MOTES & CRISP FOREGROUND SPARKS
      // ------------------------------------------------------------------
      ctx.globalCompositeOperation = 'lighter';
      drawParticlesForLayer(1);
      drawParticlesForLayer(2);
    };

    const tick = (now: number) => {
      if (!isVisible || document.visibilityState === 'hidden') {
        rafId = null;
        return;
      }

      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      const dt = prefersReducedMotion ? rawDt * 0.2 : rawDt;
      elapsed += dt;

      updateSpeechEngine(dt);
      drawFrame(elapsed, dt);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    // Draw initial frame immediately and begin 60fps loop
    updateSpeechEngine(0.016);
    drawFrame(elapsed, 0.016);
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      drawFrame(elapsed, 0.016);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Interactive 3D parallax + touch/cursor acoustic ripple pulses
    const pushRipple = (nx: number, strength: number) => {
      if (ripples.length >= 6) {
        ripples.shift();
      }
      ripples.push({
        nx: Math.max(0.15, Math.min(0.85, nx)),
        age: 0,
        strength,
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      targetParallaxX = (nx - 0.5) * 2;
      targetParallaxY = (ny - 0.5) * 2;

      const now = performance.now();
      if (now - lastMoveRippleTime > 170) {
        lastMoveRippleTime = now;
        pushRipple(nx, 0.48);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      targetParallaxX = (nx - 0.5) * 2;
      targetParallaxY = (ny - 0.5) * 2;

      pushRipple(nx, 0.95);
      // Wake speech phrase gently if tapped during a breath pause
      if (inBreathPause) {
        inBreathPause = false;
        phaseTimer = 0;
        syllableEnergy = Math.max(syllableEnergy, 0.8);
      }
    };

    const handlePointerLeave = () => {
      targetParallaxX = 0;
      targetParallaxY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerdown', handlePointerDown, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    container.addEventListener('pointercancel', handlePointerLeave, { passive: true });

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('pointercancel', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Cinematic 3D volumetric voice frequency visualizer"
      role="img"
      className="absolute inset-0 overflow-hidden bg-[#04070E] select-none"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Ultra-Fine Atmospheric Vignette (strictly pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(4,7,14,0.72)_100%)]"
      />

      {/* Luxury Studio Telemetry HUD (strictly pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3.5 top-3 z-10 flex items-center justify-between gap-2 font-mono text-[9px] tracking-[0.14em] text-[rgba(226,232,240,0.45)] uppercase"
      >
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.85)]" />
          </span>
          <span>NEURAL VOICE ENGINE</span>
        </span>
        <span className="tabular-nums">48 kHz &bull; 24-BIT</span>
      </div>
    </div>
  );
}
