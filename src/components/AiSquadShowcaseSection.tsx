import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { ServiceInquiryPreset } from './ContactSection';
import { SpotlightCard } from './SpotlightCard';

const SQUAD_VIDEO_ID = 'NpJ9hL7biqA';
const SQUAD_YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${SQUAD_VIDEO_ID}`;
const SQUAD_YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${SQUAD_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
const SQUAD_THUMBNAIL_URL = `https://i.ytimg.com/vi/${SQUAD_VIDEO_ID}/hqdefault.jpg`;

interface SquadAgent {
  name: string;
  role: string;
  description: string;
  dotClass: string;
}

const SQUAD_AGENTS: SquadAgent[] = [
  {
    name: 'TARAK',
    role: 'Master Orchestrator Agent',
    description: 'Mission planning & multi-agent coordination',
    dotClass: 'bg-[#11100E]',
  },
  {
    name: 'MAHESH',
    role: 'Web & UI Architect Agent',
    description: 'Autonomous code & responsive web architecture',
    dotClass: 'bg-[#9A7D50]',
  },
  {
    name: 'KAMESH',
    role: 'Sales Closer Agent',
    description: 'Conversion copywriting, lead capture & WhatsApp booking flows',
    dotClass: 'bg-[#1F5C46]',
  },
  {
    name: 'RUPESH',
    role: 'Voice Executive Agent',
    description: 'Natural AI voice greetings & automated booking desks',
    dotClass: 'bg-[#6B5B45]',
  },
  {
    name: 'GANESH',
    role: 'Intel & SEO Analyst Agent',
    description: 'Competitor audits, SEO structure & business analytics',
    dotClass: 'bg-[#C8B08A]',
  },
];

interface AiSquadShowcaseSectionProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

export function AiSquadShowcaseSection({
  onSelectInquiry,
}: AiSquadShowcaseSectionProps) {
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);

  return (
    <section
      id="ai-squad-preview"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard
            accent="cyan"
            className="rounded-3xl p-5 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: 9:16 Vertical Phone-Frame YouTube Short Preview */}
              <div className="flex flex-col items-center lg:col-span-5">
                <div className="relative w-full max-w-[300px] rounded-[2.2rem] border border-[#DDD5C7] bg-[#11100E] p-2.5 shadow-[0_24px_60px_-24px_rgba(31,28,24,0.28)]">
                  {/* Phone Top Bezel Speaker */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mb-2 flex items-center justify-center gap-2"
                  >
                    <span className="h-1 w-12 rounded-full bg-white/20" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8B08A]/70" />
                  </div>

                  {/* 9:16 Vertical Screen */}
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.65rem] border border-white/10 bg-[#141210]">
                    {isPlayingEmbed ? (
                      <iframe
                        src={SQUAD_YOUTUBE_EMBED_URL}
                        title="Watch Our AI Squad Build a Flagship Website Live"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsPlayingEmbed(true)}
                        aria-label="Play AI Squad workflow preview video"
                        className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#141210] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B08A]"
                      >
                        <img
                          src={SQUAD_THUMBNAIL_URL}
                          alt="AI Squad live workflow preview thumbnail"
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/30 to-[#141210]/55"
                        />

                        {/* Top Live Badge inside Phone */}
                        <div className="absolute top-3.5 right-3.5 left-3.5 z-10 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8B08A]/45 bg-[#11100E]/85 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] text-[#F7F4EE] uppercase backdrop-blur-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#C8B08A]" />
                            5-AGENT SQUAD
                          </span>
                          <span className="rounded-full border border-white/20 bg-[#11100E]/80 px-2 py-0.5 font-mono text-[9px] text-[#E7E1D6] backdrop-blur-md">
                            9:16 SHORT
                          </span>
                        </div>

                        {/* Center Play Trigger */}
                        <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#FFFDF9]/50 bg-[#FFFDF9]/95 text-[#11100E] shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-all duration-200 group-hover:scale-105 group-hover:bg-white">
                          <Play
                            className="ml-0.5 h-6 w-6 fill-current"
                            aria-hidden="true"
                          />
                        </span>

                        {/* Bottom Caption Overlay */}
                        <div className="absolute right-3.5 bottom-4 left-3.5 z-10 rounded-xl border border-white/15 bg-[#11100E]/88 px-3 py-2.5 backdrop-blur-md">
                          <p className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#C8B08A] uppercase">
                            Click to Play Preview
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#FFFDF9]">
                            Multi-Agent Command to Deployed Site
                          </p>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Direct YouTube Fallback Link */}
                  <div className="mt-2.5 flex items-center justify-between px-2">
                    <span className="font-mono text-[10px] tracking-[0.08em] text-[#E7E1D6]/75 uppercase">
                      YouTube Short
                    </span>
                    <a
                      href={SQUAD_YOUTUBE_WATCH_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-medium text-[#C8B08A] transition-colors hover:text-[#FFFDF9]"
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Header, 5 Agent Cards & CTA Buttons */}
              <div className="lg:col-span-7">
                {/* Pill Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C8B08A]/45 bg-[#FAF8F3] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1F5C46] opacity-55" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1F5C46]" />
                  </span>
                  <span>WORKFLOW PREVIEW</span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#11100E] leading-[1.15] sm:text-3xl lg:text-[36px]">
                  Watch Our AI Squad Build a Flagship Website Live
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
                  From a single command to a deployed business
                  website&mdash;orchestrated in real time by our 5-agent
                  business squad (strictly non-video autonomous agents):
                </p>

                {/* All 5 Agent Cards */}
                <div className="mt-6 space-y-2.5">
                  {SQUAD_AGENTS.map((agent) => (
                    <div
                      key={agent.name}
                      className="flex flex-col gap-2 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] px-4 py-3 transition-colors duration-150 hover:border-[#C8B08A] hover:bg-white sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${agent.dotClass}`}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#11100E]">
                            <span className="font-mono tracking-[0.04em] text-[#8C6A36]">
                              {agent.name}
                            </span>{' '}
                            <span className="text-[#C8B08A]">&mdash;</span>{' '}
                            <span>{agent.role}</span>
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#3D3832]">
                            {agent.description}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-1 self-start rounded-full border border-[#E7E1D6] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-[#3D3832] sm:self-center">
                        <Sparkles
                          className="h-2.5 w-2.5 text-[#8C6A36]"
                          aria-hidden="true"
                        />
                        <span>Concept Demo</span>
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectInquiry({
                        projectType: 'Custom AI Agent & Automation',
                        serviceName: 'Custom 5-Agent Business AI Build',
                        rate: 'Custom Scope',
                      })
                    }
                    className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] transition-all duration-200 hover:bg-[#332E28] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] sm:text-sm"
                  >
                    <span>Book Your Custom AI Build</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={SQUAD_YOUTUBE_WATCH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-5 py-2.5 text-xs font-semibold text-[#11100E] transition-all duration-200 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] sm:text-sm"
                  >
                    <Play
                      className="h-3.5 w-3.5 shrink-0 fill-current text-[#8C6A36]"
                      aria-hidden="true"
                    />
                    <span>Watch Real Agent in Action</span>
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
