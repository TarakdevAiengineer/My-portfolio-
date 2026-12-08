import { ArrowDownRight, ArrowUpRight, Globe, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { HolographicReactorCanvas } from './HolographicReactorCanvas';
import { SpotlightCard } from './SpotlightCard';

const CORE_STACK_TICKER = [
  'CLOUDFLARE WORKERS',
  'GEMINI AI',
  'MAPLIBRE GL',
  'REACT',
  'VITE',
  'ELEVENLABS',
  '4K HDR MOTION',
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Split-Screen Editorial Hero (Tightened Above-the-Fold Rhythm) */}
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Top Status Badge */}
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#1F5C46]/30 bg-[#FFFEFB]/[0.94] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_4px_14px_rgba(17,16,14,0.05)] sm:gap-2.5 sm:px-4">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#1F5C46]" />
              <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#1F5C46] whitespace-nowrap">
                AVAILABLE FOR SELECT PROJECTS
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.02em] leading-[1.1] sm:text-7xl md:text-[5rem]">
              <span className="text-[#11100E]">TARAK</span>
              <span className="italic text-[#8C6A36]">.DEV</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3 text-lg font-semibold tracking-[-0.015em] text-[#3D3832] sm:text-xl lg:text-[1.45rem] leading-snug">
              Full-Stack Web, Mobile App (iOS/Android) &amp; Systems Engineer
            </p>

            {/* Subheadline */}
            <p className="mt-3.5 max-w-xl text-sm font-medium leading-[1.6] text-[#3D3832] sm:text-base">
              Engineering high-speed custom web platforms, iOS &amp; Android
              apps, real-time 3D product showcases, secure UPI payment
              infrastructure, and 24/7 voice automation systems on React,
              Cloudflare Edge, and Firebase.
            </p>

            {/* Side-by-Side 2-Column Pill CTA Row with Champagne Sheen on Tap/Hover */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href="#ai-labs"
                className="cta-champagne-sheen inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#11100E] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_-8px_rgba(17,16,14,0.34)] transition-colors duration-200 hover:bg-[#26231F] active:scale-[0.98] whitespace-nowrap sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
              >
                <span>Explore Live Builds</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#E5CFA8] sm:h-4 sm:w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="cta-champagne-sheen inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-white to-[#FDFBF7] px-4 py-2.5 text-[13px] font-semibold text-[#11100E] shadow-[inset_0_1px_0_rgba(255,255,255,0.98),inset_0_0_0_1px_rgba(216,204,186,0.95),0_8px_22px_-8px_rgba(17,16,14,0.08)] transition-shadow duration-200 hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_0_0_1px_rgba(140,106,54,0.72),0_12px_28px_-8px_rgba(17,16,14,0.12)] active:scale-[0.98] whitespace-nowrap sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]/70"
              >
                <span>Start a Project</span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 shrink-0 text-[#8C6A36] sm:h-4 sm:w-4"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right High-Contrast Apple/Stripe-Level 3D Studio Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="porcelain-media-frame relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#C5A87A]/75 to-transparent"
              />
              <HolographicReactorCanvas />
            </div>
          </motion.div>
        </div>

        {/* Upgraded 2-Column Luxury Bento Proof Grid + Slim Infinite Stack Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 space-y-3.5 lg:mt-10"
        >
          {/* Row 1: Balanced 2-Column Luxury Bento Proof Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {/* Card 1: Live Deployed Systems */}
            <a
              href="#ai-labs"
              aria-label="Explore Live Deployed Systems — 4+ Live Apps on Edge"
              className="group block rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C46]"
            >
              <SpotlightCard
                accent="emerald"
                className="h-full p-5 sm:p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <Globe className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-2.5 py-0.5 font-mono text-xs font-medium tracking-[0.04em] text-[#1F5C46] whitespace-nowrap">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5C46]" />
                        <span>4+ Live Apps &middot; Edge</span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#8C6A36] transition-colors duration-200 group-hover:text-[#11100E]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-2.5 font-display text-xl font-semibold text-[#11100E] sm:text-[1.35rem]">
                      Live Deployed Systems
                    </h2>
                    <p className="mt-1 text-sm font-medium leading-[1.6] text-[#3D3832]">
                      Locality Live Index, Voice Studio, CRUNCHX 3D &amp; Dark Stark running globally on edge networks.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </a>

            {/* Card 2: Full-Stack AI & Maps */}
            <a
              href="#tarak3d-studio"
              aria-label="Explore Full-Stack AI and Maps — Zero-Key Proxies and Realtime WebGL"
              className="group block rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <SpotlightCard
                accent="cyan"
                className="h-full p-5 sm:p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C5A87A]/45 bg-[#FAF7F0] text-[#8C6A36] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                    <Layers className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD2C2] bg-[#FAF7F0] px-2.5 py-0.5 font-mono text-xs font-medium tracking-[0.04em] text-[#3D3832]">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5C46]" />
                        <span>Zero-Key Proxies &middot; Realtime WebGL</span>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#8C6A36] transition-colors duration-200 group-hover:text-[#11100E]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-2.5 font-display text-xl font-semibold text-[#11100E] sm:text-[1.35rem]">
                      Full-Stack AI &amp; Maps
                    </h2>
                    <p className="mt-1 text-sm font-medium leading-[1.6] text-[#3D3832]">
                      Serverless API shielding, MapLibre satellite GPS tracking, neural voice synthesis &amp; 60fps 3D PBR stages.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </a>
          </div>

          {/* Card 3: Full-Width Slim Luxury Core Stack Infinite Marquee Ticker */}
          <div
            aria-label="Core engineering stack"
            className="hero-marquee-shell porcelain-card relative overflow-hidden rounded-full py-2.5"
          >
            {/* Soft Porcelain Edge Fade Masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/85 to-transparent sm:w-16"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#FDFBF7] via-[#FDFBF7]/85 to-transparent sm:w-16"
            />

            <div className="hero-marquee-track items-center">
              {[0, 1].map((loopIndex) => (
                <div
                  key={loopIndex}
                  aria-hidden={loopIndex === 1}
                  className="flex shrink-0 items-center"
                >
                  {CORE_STACK_TICKER.map((item) => (
                    <span
                      key={`${loopIndex}-${item}`}
                      className="inline-flex items-center font-mono text-xs font-medium tracking-[0.12em] text-[#3D3832] uppercase"
                    >
                      <span className="px-4 sm:px-5">{item}</span>
                      <span
                        aria-hidden="true"
                        className="text-[#8C6A36]"
                      >
                        &middot;
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
