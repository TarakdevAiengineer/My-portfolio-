import { ArrowRight, ArrowUpRight, Mic } from 'lucide-react';
import type { ServiceInquiryPreset } from './ContactSection';
import { ObsidianServiceCard } from './flagship-previews/SurfaceCard';
import { VoiceFrequencyVisualizer } from './VoiceFrequencyVisualizer';

const VOICE_STUDIO_LIVE_URL = 'https://tarak-verse-voice-studio.pages.dev/';

const VOICE_STUDIO_STACK = [
  'Voice Synthesis',
  'Voice Cloning',
  'Audio Dubbing',
  'Cloudflare Workers Backend',
  'Credit Billing',
  'Firebase Auth',
] as const;

interface VoiceStudioSpotlightCardProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

export function VoiceStudioSpotlightCard({
  onSelectInquiry,
}: VoiceStudioSpotlightCardProps) {
  return (
    <ObsidianServiceCard accent="cyan" featured>
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Content Column */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            {/* Status Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-emerald-300 uppercase whitespace-nowrap">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>LIVE IN PRODUCTION</span>
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-slate-400 uppercase sm:text-[11px]">
                VOICE AI SAAS &bull; CLOUDFLARE WORKERS
              </span>
            </div>

            {/* Title & Description */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/[0.08] text-[#38bdf8]">
                <Mic className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl">
                Tarak Verse Voice Studio
              </h3>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Production neural audio SaaS for studio-grade voice synthesis,
              instant voice cloning, and multilingual audio dubbing. Powered by
              a zero-exposure Cloudflare Workers backend, live Web Audio
              waveforms, Firebase Auth, and multi-tier credit billing.
            </p>

            {/* Technical Stack Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {VOICE_STUDIO_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center">
            <a
              href={VOICE_STUDIO_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-2.5 text-xs font-semibold text-[#05070B] transition-all duration-200 hover:bg-[#7dd3fc] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <span>Launch Live Studio</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() =>
                onSelectInquiry({
                  projectType: 'Full-Stack Web Application',
                  serviceName: 'Similar to Tarak Verse Voice Studio',
                  rate: '₹1,00,000 – ₹1,50,000+',
                })
              }
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors duration-150 hover:border-[#38bdf8]/45 hover:bg-white/[0.06] hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <span>Request Similar Build</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right Real-Time 3D Voice Frequency Visualizer Preview */}
        <div className="relative min-h-[250px] overflow-hidden border-t border-white/[0.07] bg-[#04070E] lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
          <VoiceFrequencyVisualizer />

          {/* Edge Vignette & Seam Blend (strictly pointer-events-none) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E]/85 via-transparent to-[#04070E]/20 lg:bg-gradient-to-r lg:from-[#0A0E17]/65 lg:via-transparent lg:to-transparent"
          />

          {/* Clickable Live URL Footer Bar */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20">
            <a
              href={VOICE_STUDIO_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/url pointer-events-auto relative z-20 flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/[0.12] bg-[#05070B]/85 px-3.5 py-2.5 text-slate-300 backdrop-blur-md transition-colors duration-150 hover:border-cyan-400/40 hover:text-cyan-300 active:border-cyan-300/60 active:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] transition-colors">
                <span className="truncate">
                  tarak-verse-voice-studio.pages.dev
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover/url:translate-x-0.5 group-hover/url:-translate-y-0.5 group-hover/url:text-cyan-300 group-active/url:text-cyan-200"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-emerald-300">
                200 OK
              </span>
            </a>
          </div>
        </div>
      </div>
    </ObsidianServiceCard>
  );
}
