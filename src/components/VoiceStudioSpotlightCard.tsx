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
    <ObsidianServiceCard
      accent="cyan"
      featured
      className="transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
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
                <span>LIVE IN PRODUCTION</span>
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#8C6A36] uppercase sm:text-[11px]">
                VOICE AI SAAS &bull; CLOUDFLARE WORKERS
              </span>
            </div>

            {/* Title & Description */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#11100E]">
                <Mic className="h-5 w-5 text-[#8C6A36]" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#11100E] sm:text-3xl">
                Tarak Verse Voice Studio
              </h3>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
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
                  className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] font-medium text-[#3D3832]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-col gap-3 border-t border-[#E7E1D6] pt-5 sm:flex-row sm:items-center">
            <a
              href={VOICE_STUDIO_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] transition-all duration-200 hover:bg-[#332E28] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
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
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-5 py-2.5 text-xs font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <span>Request Similar Build</span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#8C6A36]"
                strokeWidth={1.65}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Right Double-Bezel Porcelain Showcase Frame Around Dark 3D Acoustic Stage */}
        <div className="flex flex-col border-t border-[#E7E0D4] bg-[#FBF9F5] p-3 sm:p-4 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div className="porcelain-media-frame relative flex-1 overflow-hidden">
            <div className="porcelain-glare-sweep" aria-hidden="true" />
            <div className="relative h-full min-h-[260px] w-full overflow-hidden rounded-[18px] bg-[#04070E] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] lg:min-h-full">
              <VoiceFrequencyVisualizer />

              {/* Edge Vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04070E]/80 via-transparent to-[#04070E]/20"
              />

              {/* Clickable Live URL Footer Bar */}
              <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-20">
                <a
                  href={VOICE_STUDIO_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/url pointer-events-auto relative z-20 flex w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-white/25 bg-white/95 px-4 py-2.5 text-[#11100E] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_10px_24px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-150 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A87A]"
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] font-medium">
                    <span className="truncate">
                      tarak-verse-voice-studio.pages.dev
                    </span>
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
