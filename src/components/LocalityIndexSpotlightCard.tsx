import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Radar,
  ShieldAlert,
} from 'lucide-react';
import type { ServiceInquiryPreset } from './ContactSection';
import { ObsidianServiceCard } from './flagship-previews/SurfaceCard';

const LOCALITY_LIVE_URL = 'https://crime-and-death-index.pages.dev/';

const LOCALITY_HIGHLIGHTS = [
  {
    title: 'Real-Time Area Intelligence:',
    detail:
      'Live crime metrics, leading mortality causes, and safety alerts powered by a secure serverless Cloudflare Worker proxy with zero exposed API keys.',
  },
  {
    title: 'HD Satellite & Walking GPS:',
    detail:
      'Interactive MapLibre rooftops, smooth real-time walking GPS with compass heading, and an in-app 360° Street View modal.',
  },
  {
    title: 'Emergency & Civic Helpers:',
    detail:
      'Instant nearby Police & Hospital lookup, live road routing, and one-tap emergency helplines.',
  },
] as const;

const LOCALITY_STACK = [
  'Vite',
  'MapLibre GL',
  'Cloudflare Workers',
  'Gemini AI',
  'Live GPS',
  'PWA',
] as const;

interface LocalityIndexSpotlightCardProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

export function LocalityIndexSpotlightCard({
  onSelectInquiry,
}: LocalityIndexSpotlightCardProps) {
  return (
    <ObsidianServiceCard
      accent="emerald"
      featured
      className="group/locality transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.995]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Content Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            {/* Status Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#3D3832] uppercase tabular-nums">
                PROJECT 01
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1F5C46] uppercase whitespace-nowrap">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1F5C46] opacity-55" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1F5C46]" />
                </span>
                <span>LIVE WEB APP &bull; PWA</span>
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#8C6A36] uppercase sm:text-[11px]">
                FEATURED LAUNCH &bull; HD SATELLITE GPS
              </span>
            </div>

            {/* Title */}
            <div className="mt-5 flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#11100E] transition-colors duration-200 group-hover/locality:border-[#C8B08A]">
                <Radar className="h-5 w-5 text-[#1F5C46]" strokeWidth={1.65} aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#11100E] leading-tight sm:text-3xl">
                Locality &mdash; Live Crime &amp; Death Rate Index
              </h3>
            </div>

            {/* Primary Live Link Action Row (directly above description & feature breakdown) */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={LOCALITY_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#332E28] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
              >
                <span>Launch Live App</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
              </a>

              <a
                href={LOCALITY_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 font-mono text-[11px] text-[#3D3832] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white hover:text-[#11100E] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
              >
                <span className="truncate">crime-and-death-index.pages.dev</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8C6A36]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Short Summary directly under the link */}
            <p className="mt-5 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
              Check the real-time crime rate, mortality data, and safety score
              in your area with HD satellite hybrid maps, smooth walking GPS,
              and in-app 360&deg; Street View.
            </p>

            {/* Clean 3-Point Feature Highlight */}
            <ul className="mt-4 space-y-2.5 border-t border-[#E7E1D6] pt-4">
              {LOCALITY_HIGHLIGHTS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3D3832] sm:text-[13.5px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5C46]"
                  />
                  <span>
                    <strong className="font-semibold text-[#11100E]">
                      {item.title}
                    </strong>{' '}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills & Similar Build Trigger at Bottom of Card */}
          <div className="mt-6 flex flex-col gap-4 border-t border-[#E7E1D6] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {LOCALITY_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] font-medium text-[#3D3832] transition-colors duration-150 group-hover/locality:border-[#DDD5C7]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectInquiry({
                  projectType: 'Full-Stack Web Application',
                  serviceName: 'Similar to Locality — Live Safety & GIS PWA',
                  rate: '₹1,00,000 – ₹1,50,000+',
                })
              }
              className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <span>Request Similar Build</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#8C6A36]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right Double-Bezel Porcelain Cartographic Showcase Frame */}
        <div className="flex flex-col border-t border-[#E7E0D4] bg-[#FBF9F5] p-3 sm:p-4 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div className="porcelain-media-frame relative flex-1 overflow-hidden">
            <div className="porcelain-glare-sweep" aria-hidden="true" />
            <div className="relative h-full min-h-[280px] w-full overflow-hidden rounded-[18px] border border-[#E7E0D4] bg-[#F4EFE6] lg:min-h-full">
              {/* Warm Pearl Cartographic Radial Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,249,0.65)_0%,rgba(244,239,230,0.45)_55%,rgba(231,225,214,0.65)_100%)]"
              />

          <svg
            aria-hidden="true"
            viewBox="0 0 420 340"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-95 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/locality:scale-[1.03]"
          >
            <defs>
              <pattern
                id="locality-sat-grid"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="rgba(31,28,24,0.06)"
                  strokeWidth="0.75"
                />
              </pattern>
              <radialGradient id="locality-gps-cone" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(61,107,89,0.36)" />
                <stop offset="100%" stopColor="rgba(61,107,89,0)" />
              </radialGradient>
              <radialGradient id="locality-heat-zone" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(200,176,138,0.42)" />
                <stop offset="60%" stopColor="rgba(200,176,138,0.14)" />
                <stop offset="100%" stopColor="rgba(200,176,138,0)" />
              </radialGradient>
            </defs>

            <rect width="420" height="340" fill="url(#locality-sat-grid)" />

            {/* Stylized Urban Road Arteries */}
            <g
              fill="none"
              stroke="rgba(31,28,24,0.15)"
              strokeLinecap="round"
            >
              <path d="M -20 90 Q 115 110 215 162 T 445 142" strokeWidth="5.5" />
              <path d="M 98 -10 Q 145 120 215 162 T 292 355" strokeWidth="4.2" />
              <path d="M -10 240 Q 130 208 215 162 T 430 236" strokeWidth="2.8" />
              <path d="M 285 -10 L 252 150 L 348 345" strokeWidth="2.2" />
            </g>

            {/* Live Sage Walking / Emergency Route Overlay */}
            <path
              d="M 122 108 L 166 132 L 215 162 L 274 148 L 316 112"
              fill="none"
              stroke="#3D6B59"
              strokeWidth="2.4"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />

            {/* Architectural Rooftop Footprints */}
            <g
              fill="rgba(255,253,249,0.88)"
              stroke="rgba(154,125,80,0.32)"
              strokeWidth="1"
            >
              <rect x="48" y="42" width="46" height="30" rx="3" />
              <rect x="148" y="54" width="60" height="34" rx="3" />
              <rect x="296" y="48" width="54" height="38" rx="3" />
              <rect x="64" y="138" width="58" height="40" rx="3" />
              <rect x="278" y="182" width="68" height="44" rx="3" />
              <rect x="132" y="218" width="62" height="36" rx="3" />
            </g>

            {/* Subtle Champagne Risk Zone Halo */}
            <circle cx="118" cy="112" r="56" fill="url(#locality-heat-zone)" />

            {/* Walking GPS Compass Cone */}
            <path
              d="M 215 162 L 168 92 A 84 84 0 0 1 262 92 Z"
              fill="url(#locality-gps-cone)"
            />

            {/* Concentric Radar Range Rings */}
            <circle
              cx="215"
              cy="162"
              r="52"
              fill="none"
              stroke="rgba(31,28,24,0.20)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle
              cx="215"
              cy="162"
              r="94"
              fill="none"
              stroke="rgba(154,125,80,0.22)"
              strokeWidth="1"
            />
          </svg>

          {/* Top Telemetry HUD (strictly pointer-events-none) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3.5 top-3 z-10 flex items-center justify-between gap-2 font-mono text-[9.5px] font-medium tracking-[0.12em] text-[#3D3832] uppercase"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E1D6] bg-[#FFFDF9]/90 px-2.5 py-1 backdrop-blur-sm">
              <Compass className="h-3 w-3 text-[#1F5C46]" aria-hidden="true" />
              <span>HD SATELLITE &bull; LIVE GPS</span>
            </span>
            <span className="rounded-full border border-[#E7E1D6] bg-[#FFFDF9]/90 px-2.5 py-1 backdrop-blur-sm">
              360&deg; STREET VIEW
            </span>
          </div>

          {/* Center Live GPS Beacon & Civic Markers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="relative -mt-4 flex items-center justify-center">
              <span className="absolute h-10 w-10 animate-ping rounded-full bg-[#1F5C46]/25" />
              <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#11100E] shadow-[0_4px_14px_rgba(31,28,24,0.35)]" />
            </div>

            {/* Civic Helper Floating Micro-Tags */}
            <div className="absolute top-[28%] right-[10%] inline-flex items-center gap-1 rounded-full border border-[#1F5C46]/30 bg-[#FFFDF9]/95 px-2.5 py-1 font-mono text-[9px] font-semibold text-[#1F5C46] shadow-sm backdrop-blur-md">
              <MapPin className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
              <span>POLICE &bull; 0.4 KM</span>
            </div>

            <div className="absolute bottom-[32%] left-[8%] inline-flex items-center gap-1 rounded-full border border-[#C8B08A]/60 bg-[#FFFDF9]/95 px-2.5 py-1 font-mono text-[9px] font-semibold text-[#11100E] shadow-sm backdrop-blur-md">
              <ShieldAlert className="h-2.5 w-2.5 shrink-0 text-[#8C6A36]" aria-hidden="true" />
              <span>SAFETY INDEX &bull; LIVE</span>
            </div>
          </div>

          {/* Clickable Frosted Pearl Live URL Footer Bar */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20">
            <a
              href={LOCALITY_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/url pointer-events-auto relative z-20 flex w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-[#DDD5C7] bg-[#FFFDF9]/95 px-4 py-2.5 text-[#11100E] shadow-[0_8px_20px_rgba(31,28,24,0.08)] backdrop-blur-md transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] font-medium">
                <span className="truncate">crime-and-death-index.pages.dev</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8C6A36] transition-transform duration-150 group-hover/url:translate-x-0.5 group-hover/url:-translate-y-0.5 group-hover/url:text-[#11100E]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
                <span className="shrink-0 font-mono text-[10px] font-semibold text-[#1F5C46]">
                  200 OK
                </span>
              </a>
            </div>
            </div>
          </div>
        </div>
      </div>
    </ObsidianServiceCard>
  );
}
