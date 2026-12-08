import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Layers,
  Server,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';
import { FlagshipProject } from '../data/portfolioData';

interface DarkStarkShowcaseCardProps {
  project: FlagshipProject;
  onOpenCaseStudy: (project: FlagshipProject) => void;
}

const ENGINEERING_HIGHLIGHTS = [
  {
    id: 'zapupi-gateway',
    title: 'Automated ZapUPI Gateway',
    description:
      '100% instant automated UPI wallet crediting with zero manual UTR verification.',
    icon: Zap,
    accent: 'sage' as const,
  },
  {
    id: 'support-admin-terminal',
    title: 'Two-Way Support & Admin Terminal',
    description:
      'Interactive customer ticket threads synced in real time with a dedicated Admin Terminal for filtering, replying, and status management.',
    icon: Terminal,
    accent: 'champagne' as const,
  },
  {
    id: 'serverless-edge',
    title: 'Serverless Edge Architecture',
    description:
      'Custom Cloudflare Workers API proxy handling automated SMM v2 order placement, live balance syncing, and multi-currency conversion.',
    icon: Server,
    accent: 'sage' as const,
  },
  {
    id: 'mobile-first-ux',
    title: 'Mobile-First Responsive UX',
    description:
      'Adaptive mobile and desktop navigation, real-time order tracking, and fast zero-clutter checkout flows.',
    icon: Smartphone,
    accent: 'champagne' as const,
  },
];

const TECH_STACK_BADGES = [
  'React',
  'Cloudflare Pages & Workers',
  'Firebase Auth & DB',
  'ZapUPI API',
  'Tailwind CSS',
] as const;

/* 6px Warm Metallic-Bronze & Charcoal Extruded Slab Layers (-1px through -6px) */
const EXTRUDED_PRISMATIC_LAYERS = [
  'emblem-extrude-1 border border-[#FFFDF9]/70 bg-gradient-to-r from-[#C8B08A] via-[#3A352E] to-[#9A7D50] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]',
  'emblem-extrude-2 border border-[#C8B08A]/70 bg-gradient-to-r from-[#9A7D50] via-[#2A2620] to-[#7D633B]',
  'emblem-extrude-3 border border-[#C8B08A]/50 bg-gradient-to-r from-[#7D633B] via-[#1F1C18] to-[#5E4A2D]',
  'emblem-extrude-4 border border-[#9A7D50]/40 bg-gradient-to-r from-[#5E4A2D] via-[#181512] to-[#4A3B24]',
  'emblem-extrude-5 border border-[#9A7D50]/30 bg-gradient-to-r from-[#3D3120] via-[#14110F] to-[#3A2E1D]',
  'emblem-extrude-6 border border-black/30 bg-[#11100E] shadow-[0_14px_24px_rgba(31,28,24,0.34)]',
] as const;

const EMBER_PARTICLES = [
  { id: 'e1', posClass: 'ember-1', colorClass: 'h-[2.5px] w-[2.5px] bg-[#C8B08A]' },
  { id: 'e2', posClass: 'ember-2', colorClass: 'h-[2px] w-[2px] bg-[#9A7D50]' },
  { id: 'e3', posClass: 'ember-3', colorClass: 'h-[3px] w-[3px] bg-[#1F5C46]' },
  { id: 'e4', posClass: 'ember-4', colorClass: 'h-[2px] w-[2px] bg-[#C8B08A]' },
  { id: 'e5', posClass: 'ember-5', colorClass: 'h-[2.5px] w-[2.5px] bg-[#11100E]/60' },
  { id: 'e6', posClass: 'ember-6', colorClass: 'h-[2px] w-[2px] bg-[#9A7D50]' },
] as const;

export function DarkStarkShowcaseCard({
  project,
  onOpenCaseStudy,
}: DarkStarkShowcaseCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const popResetTimerRef = useRef<number | null>(null);
  const spinTimerRef = useRef<number | null>(null);
  const [spinCount, setSpinCount] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    return () => {
      if (popResetTimerRef.current !== null) {
        window.clearTimeout(popResetTimerRef.current);
      }
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  const updateCardSpotlight = (clientX: number, clientY: number) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    card.style.setProperty('--card-spot-x', `${(clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty('--card-spot-y', `${(clientY - rect.top).toFixed(1)}px`);
    card.style.setProperty('--card-spot-opacity', '1');
  };

  const hideCardSpotlight = () => {
    cardRef.current?.style.setProperty('--card-spot-opacity', '0');
  };

  const applyTiltAtPoint = (
    clientX: number,
    clientY: number,
    popped = false,
  ) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const normX = Math.max(
      -1,
      Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1),
    );
    const normY = Math.max(
      -1,
      Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1),
    );

    const rotY = normX * 18;
    const rotX = -normY * 16;
    const glareX = 50 + normX * 42;
    const glareY = 50 + normY * 42;
    const glareAngle = 125 + normX * 42 - normY * 24;

    el.dataset.tracking = 'true';
    el.style.setProperty('--tilt-rx', `${rotX.toFixed(2)}deg`);
    el.style.setProperty('--tilt-ry', `${rotY.toFixed(2)}deg`);
    el.style.setProperty('--tilt-z', popped ? '18px' : '10px');
    el.style.setProperty('--tilt-scale', popped ? '1.05' : '1.03');
    el.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
    el.style.setProperty('--glare-angle', `${glareAngle.toFixed(1)}deg`);
    el.style.setProperty('--glare-opacity', popped ? '0.78' : '0.58');
  };

  const resetTilt = () => {
    const el = stageRef.current;
    if (!el) return;
    el.dataset.tracking = 'false';
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-z', '0px');
    el.style.setProperty('--tilt-scale', '1');
    el.style.setProperty('--glare-x', '50%');
    el.style.setProperty('--glare-y', '32%');
    el.style.setProperty('--glare-angle', '125deg');
    el.style.setProperty('--glare-opacity', '0.32');
  };

  const triggerEmblemSpin = () => {
    if (spinTimerRef.current !== null) {
      window.clearTimeout(spinTimerRef.current);
    }
    setSpinCount((c) => c + 1);
    setIsSpinning(true);
    spinTimerRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      spinTimerRef.current = null;
    }, 980);
  };

  const handleEmblemPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    applyTiltAtPoint(e.clientX, e.clientY, e.buttons > 0);
  };

  const handleEmblemPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (popResetTimerRef.current !== null) {
      window.clearTimeout(popResetTimerRef.current);
      popResetTimerRef.current = null;
    }
    applyTiltAtPoint(e.clientX, e.clientY, true);
  };

  const handleEmblemPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') {
      popResetTimerRef.current = window.setTimeout(() => {
        resetTilt();
        popResetTimerRef.current = null;
      }, 280);
    } else {
      applyTiltAtPoint(e.clientX, e.clientY, false);
    }
  };

  const handleEmblemTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    applyTiltAtPoint(touch.clientX, touch.clientY, true);
  };

  const handleEmblemKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerEmblemSpin();
    }
  };

  return (
    <article
      id="dark-stark-platform"
      ref={cardRef}
      onPointerMove={(e) => updateCardSpotlight(e.clientX, e.clientY)}
      onPointerDown={(e) => updateCardSpotlight(e.clientX, e.clientY)}
      onPointerLeave={hideCardSpotlight}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updateCardSpotlight(touch.clientX, touch.clientY);
      }}
      onTouchEnd={hideCardSpotlight}
      className="group dark-stark-obsidian relative mb-7 scroll-mt-28 overflow-visible rounded-[22px] border border-[#E7E1D6] bg-white p-5 font-sans shadow-[0_10px_30px_rgba(31,28,24,0.05)] transition-all duration-300 hover:border-[#D9C9AE] sm:p-8 lg:p-10"
    >
      {/* Clipped Subtle Editorial Champagne Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]"
      >
        <div className="dark-stark-spotlight absolute inset-0 rounded-[22px]" />
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C8B08A]/70 to-transparent" />
        <div className="dark-stark-border-beam absolute inset-0 rounded-[22px]">
          <div className="dark-stark-border-beam-rotator absolute left-1/2 top-1/2 h-[220%] w-[220%] min-h-[1200px] min-w-[1200px]" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col overflow-visible">
        {/* TOP HEADER: True 3D Extruded Emblem + Title + LIVE IN PRODUCTION Pill + Primary CTAs */}
        <div className="flex flex-col gap-5 overflow-visible border-b border-[#E7E1D6] pb-7">
          <div className="flex items-center gap-4 overflow-visible sm:gap-6 md:flex-row-reverse md:items-center md:justify-between md:gap-10">
            {/* TRUE 3D PHYSICAL EMBLEM STAGE */}
            <div
              ref={stageRef}
              role="button"
              tabIndex={0}
              aria-label="Dark Stark SMM interactive 3D emblem — tap to spin 360 degrees"
              onClick={triggerEmblemSpin}
              onKeyDown={handleEmblemKeyDown}
              onPointerMove={handleEmblemPointerMove}
              onPointerDown={handleEmblemPointerDown}
              onPointerUp={handleEmblemPointerUp}
              onPointerLeave={resetTilt}
              onPointerCancel={resetTilt}
              onTouchMove={handleEmblemTouchMove}
              onTouchEnd={() => {
                if (popResetTimerRef.current !== null) {
                  window.clearTimeout(popResetTimerRef.current);
                }
                popResetTimerRef.current = window.setTimeout(() => {
                  resetTilt();
                  popResetTimerRef.current = null;
                }, 280);
              }}
              className="group/emblem emblem-3d-stage porcelain-media-frame relative shrink-0 overflow-visible px-4 pt-5 pb-8 outline-none cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-[#161412] sm:px-5 md:px-6 md:pt-5 md:pb-9"
            >
              <div className="porcelain-glare-sweep" aria-hidden="true" />
              {/* Soft Warm Champagne Ambient Aura */}
              <div
                aria-hidden="true"
                className="animate-emblem-aura pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-[radial-gradient(circle_at_35%_48%,rgba(200,176,138,0.34)_0%,transparent_58%),radial-gradient(circle_at_70%_48%,rgba(61,107,89,0.22)_0%,transparent_60%)] blur-xl transition-all duration-300 md:-inset-4"
              />

              {/* Subtle Rising Champagne & Sage Micro-Particles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-2 -top-4 bottom-2 overflow-visible"
              >
                {EMBER_PARTICLES.map((particle) => (
                  <span
                    key={particle.id}
                    className={`ember-particle absolute rounded-full ${particle.posClass} ${particle.colorClass}`}
                  />
                ))}
              </div>

              {/* Expanding Energy Ring Pulse on Tap/Click */}
              {spinCount > 0 && isSpinning && (
                <div
                  key={`burst-${spinCount}`}
                  aria-hidden="true"
                  className="animate-energy-burst pointer-events-none absolute left-1/2 top-[44%] h-24 w-24 rounded-full border border-[#C8B08A] sm:h-28 sm:w-28"
                />
              )}

              {/* OUTER 3D WRAPPER */}
              <div className="animate-float-3d relative">
                {/* INNER 3D WRAPPER */}
                <div className="emblem-3d-interactive relative">
                  {/* Tilted Orbital Ring */}
                  <div
                    aria-hidden="true"
                    className="emblem-orbit-plane pointer-events-none absolute left-1/2 top-1/2 h-[142px] w-[142px] sm:h-[158px] sm:w-[158px] md:h-[176px] md:w-[176px]"
                  >
                    <svg
                      viewBox="0 0 180 180"
                      fill="none"
                      className="emblem-orbit-ring animate-orbit-ring h-full w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient
                          id="darkStarkOrbitStroke"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#9A7D50" stopOpacity="0.95" />
                          <stop offset="35%" stopColor="#C8B08A" stopOpacity="0.45" />
                          <stop offset="65%" stopColor="#1F1C18" stopOpacity="0.7" />
                          <stop offset="100%" stopColor="#3D6B59" stopOpacity="0.85" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="90"
                        cy="90"
                        r="86"
                        stroke="url(#darkStarkOrbitStroke)"
                        strokeWidth="1.25"
                      />
                    </svg>
                  </div>

                  {/* TAP-SPIN LAYER */}
                  <div
                    key={isSpinning ? `spin-${spinCount}` : 'spin-idle'}
                    className={`emblem-3d-spin-layer relative ${
                      isSpinning ? 'animate-emblem-spin-360' : ''
                    }`}
                  >
                    {/* 6px Extruded Slab Stack */}
                    <div className="emblem-3d-stack relative">
                      {EXTRUDED_PRISMATIC_LAYERS.map((layerClass, i) => (
                        <div
                          key={i}
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 rounded-[1.35rem] ${layerClass}`}
                        />
                      ))}

                      {/* Front Face */}
                      <div className="emblem-front-face relative rounded-[1.35rem] bg-gradient-to-br from-[#FFFDF9] via-[#C8B08A] to-[#9A7D50] p-[1.5px] shadow-[0_14px_28px_rgba(31,28,24,0.22)]">
                        <div className="relative rounded-[1.25rem] bg-gradient-to-b from-[#2A2620] via-[#1F1C18] to-[#14110F] p-[5px]">
                          <div className="relative overflow-hidden rounded-[0.95rem] bg-[#14110F]">
                            <img
                              src="/assets/aistudio/IMG_20261031_020408_05f4eee2_05f4eee2.png"
                              alt="Dark Stark SMM official brand emblem"
                              width={116}
                              height={116}
                              decoding="async"
                              draggable={false}
                              className="h-24 w-24 shrink-0 rounded-[0.95rem] object-cover sm:h-[106px] sm:w-[106px] md:h-[116px] md:w-[116px]"
                            />

                            <div
                              aria-hidden="true"
                              className="emblem-prismatic-foil pointer-events-none absolute inset-0 rounded-[0.95rem]"
                            />

                            <div
                              aria-hidden="true"
                              className="animate-emblem-glint pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                            />

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-[0.95rem] ring-1 ring-inset ring-white/25"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Warm Occlusion Shadow Beneath Emblem */}
              <div
                aria-hidden="true"
                className="animate-float-shadow pointer-events-none absolute bottom-1 left-1/2 h-3.5 w-[78%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(31,28,24,0.26)_0%,rgba(31,28,24,0.10)_52%,transparent_84%)] blur-[5px]"
              />
            </div>

            {/* Project Meta, Title & Desktop Subtitle */}
            <div className="min-w-0 flex-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#3D3832] tabular-nums sm:text-xs">
                  PROJECT {project.orderNumber}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1F5C46] whitespace-nowrap">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1F5C46] opacity-55" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1F5C46]" />
                  </span>
                  <span>LIVE IN PRODUCTION</span>
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#11100E] sm:text-3xl lg:text-[2.1rem]">
                Dark Stark SMM
              </h3>

              <p className="mt-2.5 hidden text-sm leading-relaxed text-[#3D3832] md:block sm:text-[15px]">
                Social media marketing reseller storefront with wallet, UPI top-ups, and order tracking.
              </p>
            </div>
          </div>

          {/* Mobile Subtitle */}
          <p className="text-sm leading-relaxed text-[#3D3832] md:hidden">
            Social media marketing reseller storefront with wallet, UPI top-ups, and order tracking.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full bg-[#11100E] px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_10px_24px_rgba(31,28,24,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
              >
                <span className="relative z-10">Launch Live Platform</span>
                <ArrowUpRight
                  className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}

            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-6 py-3 text-xs font-semibold text-[#11100E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <Layers className="h-4 w-4 text-[#8C6A36]" aria-hidden="true" />
              <span>Architecture Case Study</span>
            </button>
          </div>
        </div>

        {/* 2x2 DETAILED FEATURE & ENGINEERING GRID */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ENGINEERING_HIGHLIGHTS.map((feature) => {
            const Icon = feature.icon;
            const isSage = feature.accent === 'sage';

            return (
              <div
                key={feature.id}
                className="group/tile relative flex flex-col rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] p-5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#C8B08A] hover:bg-white sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover/tile:scale-105 ${
                      isSage
                        ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]'
                        : 'border-[#C8B08A]/45 bg-white text-[#8C6A36]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold tracking-tight text-[#11100E] sm:text-lg">
                      {feature.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3D3832]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* TECH STACK BADGES ROW */}
        <div className="mt-7 flex flex-col gap-3 border-t border-[#E7E1D6] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase whitespace-nowrap">
            Production Stack
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {TECH_STACK_BADGES.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] font-medium text-[#3D3832] transition-colors duration-150 hover:border-[#C8B08A] hover:text-[#11100E] whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
