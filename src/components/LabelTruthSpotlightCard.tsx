import {
  ArrowRight,
  ArrowUpRight,
  IndianRupee,
  ScanBarcode,
  ShieldCheck,
} from 'lucide-react';
import type { ServiceInquiryPreset } from './ContactSection';
import { ObsidianServiceCard } from './flagship-previews/SurfaceCard';

const LABELTRUTH_LIVE_URL = 'https://labeltruth.pages.dev/';

const LABELTRUTH_HIGHLIGHTS = [
  'Live Barcode & QR Forensics',
  'GS1 MRP & Unit Economics',
  'ICMR-NIN / WHO Limits',
  '4:5 Editorial PNG Export',
] as const;

const LABELTRUTH_STACK = [
  'React',
  'TypeScript',
  'HTML5 Canvas',
  'Client-Side Architecture',
  'Cloudflare Pages',
] as const;

const BARCODE_BARS = [
  { x: 108, w: 3 },
  { x: 114, w: 1.5 },
  { x: 119, w: 4 },
  { x: 126, w: 2 },
  { x: 132, w: 1.5 },
  { x: 137, w: 3.5 },
  { x: 144, w: 2 },
  { x: 149, w: 5 },
  { x: 158, w: 1.5 },
  { x: 163, w: 3 },
  { x: 170, w: 2 },
  { x: 176, w: 4.5 },
  { x: 184, w: 1.5 },
  { x: 189, w: 3 },
  { x: 196, w: 2 },
  { x: 202, w: 1.5 },
  { x: 207, w: 4 },
  { x: 215, w: 2.5 },
  { x: 221, w: 1.5 },
  { x: 226, w: 5 },
  { x: 235, w: 2 },
  { x: 241, w: 3 },
  { x: 248, w: 1.5 },
  { x: 253, w: 4 },
  { x: 260, w: 2 },
] as const;

interface LabelTruthSpotlightCardProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

export function LabelTruthSpotlightCard({
  onSelectInquiry,
}: LabelTruthSpotlightCardProps) {
  return (
    <ObsidianServiceCard
      accent="emerald"
      featured
      className="group/labeltruth transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.995]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Content Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            {/* Status Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#3D3832] uppercase tabular-nums">
                PROJECT 02
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1F5C46] uppercase whitespace-nowrap">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1F5C46] opacity-55" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1F5C46]" />
                </span>
                <span>LIVE WEB APP &bull; CLIENT-SIDE</span>
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#8C6A36] uppercase sm:text-[11px]">
                ZERO BACKEND &bull; FORENSIC SCANNER
              </span>
            </div>

            {/* Title & Category Tagline */}
            <div className="mt-5 flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#11100E] transition-colors duration-200 group-hover/labeltruth:border-[#C8B08A]">
                <ScanBarcode
                  className="h-5 w-5 text-[#1F5C46]"
                  strokeWidth={1.65}
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#11100E] leading-tight sm:text-3xl">
                  LabelTruth
                </h3>
                <p className="mt-1 text-xs font-semibold tracking-[-0.01em] text-[#8C6A36] sm:text-sm">
                  Real-Time Barcode, QR &amp; MRP Forensic Scanner
                </p>
              </div>
            </div>

            {/* Primary Live Link Action Row */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={LABELTRUTH_LIVE_URL}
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
                href={LABELTRUTH_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 font-mono text-[11px] text-[#3D3832] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white hover:text-[#11100E] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
              >
                <span className="truncate">labeltruth.pages.dev</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8C6A36]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Crisp 2-Line Summary */}
            <p className="mt-5 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
              Client-side forensic scanner exposing hidden oils, disguised
              sugars, INS/E-number additives, GS1 encoded MRP &amp; unit
              economics, and anti-scam QR telemetry &mdash; zero backend, zero
              accounts.
            </p>

            {/* Key Feature Highlights (4 Short Pills) */}
            <div className="mt-4 border-t border-[#E7E1D6] pt-4">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {LABELTRUTH_HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DDD5C7] bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#11100E] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] transition-colors duration-150 group-hover/labeltruth:border-[#C8B08A]/70"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5C46]"
                    />
                    <span className="truncate">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tech Stack Tags & Similar Build Trigger at Bottom of Card */}
          <div className="mt-6 flex flex-col gap-4 border-t border-[#E7E1D6] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {LABELTRUTH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] font-medium text-[#3D3832] transition-colors duration-150 group-hover/labeltruth:border-[#DDD5C7]"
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
                  serviceName:
                    'Similar to LabelTruth — Client-Side Forensic Scanner App',
                  rate: '₹60,000 – ₹1,20,000+',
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

        {/* Right Double-Bezel Porcelain Forensic Scanner Showcase Frame */}
        <div className="flex flex-col border-t border-[#E7E0D4] bg-[#FBF9F5] p-3 sm:p-4 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div className="porcelain-media-frame relative flex-1 overflow-hidden">
            <div className="porcelain-glare-sweep" aria-hidden="true" />
            <div className="relative h-full min-h-[280px] w-full overflow-hidden rounded-[18px] border border-[#E7E0D4] bg-[#F4EFE6] lg:min-h-full">
              {/* Warm Pearl Radial Studio Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,253,249,0.72)_0%,rgba(244,239,230,0.48)_55%,rgba(231,225,214,0.68)_100%)]"
              />

              {/* Architectural Forensic Barcode, GS1 MRP & QR Telemetry SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 340"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-95 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/labeltruth:scale-[1.025]"
              >
                <defs>
                  <pattern
                    id="labeltruth-blueprint-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="rgba(31,28,24,0.055)"
                      strokeWidth="0.75"
                    />
                  </pattern>
                  <linearGradient
                    id="labeltruth-scan-beam"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="rgba(31,92,70,0)" />
                    <stop offset="18%" stopColor="rgba(31,92,70,0.85)" />
                    <stop offset="50%" stopColor="rgba(140,106,54,0.95)" />
                    <stop offset="82%" stopColor="rgba(31,92,70,0.85)" />
                    <stop offset="100%" stopColor="rgba(31,92,70,0)" />
                  </linearGradient>
                  <linearGradient
                    id="labeltruth-scan-glow"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(31,92,70,0.22)" />
                    <stop offset="100%" stopColor="rgba(31,92,70,0)" />
                  </linearGradient>
                </defs>

                <rect
                  width="420"
                  height="340"
                  fill="url(#labeltruth-blueprint-grid)"
                />

                {/* Subtle Concentric Optical Measurement Rings */}
                <circle
                  cx="210"
                  cy="160"
                  r="118"
                  fill="none"
                  stroke="rgba(154,125,80,0.18)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
                <circle
                  cx="210"
                  cy="160"
                  r="146"
                  fill="none"
                  stroke="rgba(31,28,24,0.08)"
                  strokeWidth="0.75"
                />

                {/* Specimen Label Card Surface */}
                <rect
                  x="76"
                  y="78"
                  width="268"
                  height="164"
                  rx="16"
                  fill="rgba(255,253,249,0.94)"
                  stroke="rgba(200,176,138,0.55)"
                  strokeWidth="1.2"
                />

                {/* Specimen Header Divider */}
                <line
                  x1="96"
                  y1="108"
                  x2="324"
                  y2="108"
                  stroke="rgba(231,224,212,0.9)"
                  strokeWidth="1"
                />
                <text
                  x="96"
                  y="98"
                  fill="#8C6A36"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  letterSpacing="1.2"
                >
                  GS1-128 &bull; FORENSIC AUDIT
                </text>
                <text
                  x="324"
                  y="98"
                  textAnchor="end"
                  fill="#1F5C46"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  WHO / NIN
                </text>

                {/* Crisp EAN-13 Barcode Matrix */}
                <g fill="#11100E">
                  {BARCODE_BARS.map((bar, idx) => (
                    <rect
                      key={`bar-${idx}`}
                      x={bar.x}
                      y={122}
                      width={bar.w}
                      height={idx === 0 || idx === 12 || idx === 24 ? 64 : 56}
                      rx="0.6"
                    />
                  ))}
                </g>

                {/* Encoded GS1 Digits */}
                <text
                  x="185"
                  y="196"
                  textAnchor="middle"
                  fill="#3D3832"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  letterSpacing="2.4"
                >
                  8 901425 008142
                </text>

                {/* Anti-Scam Micro QR Verification Matrix */}
                <g transform="translate(278, 122)">
                  <rect
                    x="0"
                    y="0"
                    width="44"
                    height="44"
                    rx="6"
                    fill="#FAF8F3"
                    stroke="rgba(200,176,138,0.6)"
                    strokeWidth="1"
                  />
                  {/* Finder Patterns */}
                  <rect
                    x="6"
                    y="6"
                    width="11"
                    height="11"
                    rx="1.5"
                    fill="none"
                    stroke="#11100E"
                    strokeWidth="2"
                  />
                  <rect x="9.5" y="9.5" width="4" height="4" fill="#11100E" />
                  <rect
                    x="27"
                    y="6"
                    width="11"
                    height="11"
                    rx="1.5"
                    fill="none"
                    stroke="#11100E"
                    strokeWidth="2"
                  />
                  <rect x="30.5" y="9.5" width="4" height="4" fill="#11100E" />
                  <rect
                    x="6"
                    y="27"
                    width="11"
                    height="11"
                    rx="1.5"
                    fill="none"
                    stroke="#11100E"
                    strokeWidth="2"
                  />
                  <rect x="9.5" y="30.5" width="4" height="4" fill="#11100E" />
                  {/* Data Modules */}
                  <rect x="21" y="10" width="3" height="3" fill="#1F5C46" />
                  <rect x="21" y="16" width="3" height="6" fill="#11100E" />
                  <rect x="27" y="22" width="4" height="4" fill="#8C6A36" />
                  <rect x="34" y="22" width="4" height="3" fill="#11100E" />
                  <rect x="21" y="27" width="4" height="4" fill="#11100E" />
                  <rect x="28" y="30" width="4" height="4" fill="#1F5C46" />
                  <rect x="34" y="34" width="4" height="4" fill="#11100E" />
                </g>

                <text
                  x="300"
                  y="178"
                  textAnchor="middle"
                  fill="#575047"
                  fontSize="7.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  QR SAFE
                </text>

                {/* Bottom Additive & Unit Economics Strip Inside Specimen */}
                <line
                  x1="96"
                  y1="210"
                  x2="324"
                  y2="210"
                  stroke="rgba(231,224,212,0.9)"
                  strokeWidth="1"
                />
                <text
                  x="96"
                  y="228"
                  fill="#11100E"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  INS-621 &bull; PALM OIL CHECK
                </text>
                <text
                  x="324"
                  y="228"
                  textAnchor="end"
                  fill="#8C6A36"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  MRP ₹145
                </text>

                {/* Laser Scan Sweep Band */}
                <rect
                  x="84"
                  y="151"
                  width="252"
                  height="22"
                  fill="url(#labeltruth-scan-glow)"
                />
                <line
                  x1="82"
                  y1="151"
                  x2="338"
                  y2="151"
                  stroke="url(#labeltruth-scan-beam)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Precision Corner Viewfinder Brackets */}
                <g
                  fill="none"
                  stroke="#11100E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M 64 90 L 64 66 L 88 66" />
                  <path d="M 332 66 L 356 66 L 356 90" />
                  <path d="M 64 230 L 64 254 L 88 254" />
                  <path d="M 332 254 L 356 254 L 356 230" />
                </g>
              </svg>

              {/* Top Telemetry HUD (strictly pointer-events-none) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3.5 top-3 z-10 flex items-center justify-between gap-2 font-mono text-[9.5px] font-medium tracking-[0.12em] text-[#3D3832] uppercase"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E1D6] bg-[#FFFDF9]/95 px-2.5 py-1 backdrop-blur-sm">
                  <ScanBarcode
                    className="h-3 w-3 text-[#1F5C46]"
                    aria-hidden="true"
                  />
                  <span>EAN-13 &bull; GS1 PARSER</span>
                </span>
                <span className="rounded-full border border-[#E7E1D6] bg-[#FFFDF9]/95 px-2.5 py-1 backdrop-blur-sm">
                  0MS CLIENT-SIDE
                </span>
              </div>

              {/* Floating Forensic Callout Micro-Tags */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute top-[20%] right-[7%] inline-flex items-center gap-1 rounded-full border border-[#1F5C46]/30 bg-[#FFFDF9]/95 px-2.5 py-1 font-mono text-[9px] font-semibold text-[#1F5C46] shadow-sm backdrop-blur-md">
                  <ShieldCheck
                    className="h-2.5 w-2.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>INS / OIL AUDIT &bull; WHO</span>
                </div>

                <div className="absolute bottom-[23%] left-[7%] inline-flex items-center gap-1 rounded-full border border-[#C8B08A]/60 bg-[#FFFDF9]/95 px-2.5 py-1 font-mono text-[9px] font-semibold text-[#11100E] shadow-sm backdrop-blur-md">
                  <IndianRupee
                    className="h-2.5 w-2.5 shrink-0 text-[#8C6A36]"
                    aria-hidden="true"
                  />
                  <span>GS1 MRP &bull; ₹/100G</span>
                </div>
              </div>

              {/* Clickable Frosted Pearl Live URL Footer Bar */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20">
                <a
                  href={LABELTRUTH_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/url pointer-events-auto relative z-20 flex w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-[#DDD5C7] bg-[#FFFDF9]/95 px-4 py-2.5 text-[#11100E] shadow-[0_8px_20px_rgba(31,28,24,0.08)] backdrop-blur-md transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] font-medium">
                    <span className="truncate">labeltruth.pages.dev</span>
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
