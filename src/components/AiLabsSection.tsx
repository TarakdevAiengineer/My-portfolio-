import { ArrowUpRight, Layers, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  FLAGSHIP_PROJECTS,
  FlagshipProject,
  ProjectAccentTheme,
} from '../data/portfolioData';
import { formatTimestamp } from '../utils/youtube';
import type { ServiceInquiryPreset } from './ContactSection';
import { DarkStarkShowcaseCard } from './DarkStarkShowcaseCard';
import { LabelTruthSpotlightCard } from './LabelTruthSpotlightCard';
import { LocalityIndexSpotlightCard } from './LocalityIndexSpotlightCard';
import { ObsidianPhoneFrame } from './ObsidianPhoneFrame';
import { SpotlightCard } from './SpotlightCard';
import { VoiceStudioSpotlightCard } from './VoiceStudioSpotlightCard';

interface AiLabsSectionProps {
  onOpenProjectDemo: (
    project: FlagshipProject,
    chapterIndex?: number,
    autoPlay?: boolean,
  ) => void;
  onOpenCaseStudy: (project: FlagshipProject) => void;
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

const CARD_THEME: Record<
  ProjectAccentTheme,
  {
    statusBadge: string;
    labelAccent: string;
    stepHover: string;
    stepTime: string;
    primaryCta: string;
  }
> = {
  pink: {
    statusBadge: 'border-[#C8B08A]/50 bg-[#FAF8F3] text-[#8C6A36]',
    labelAccent: 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832]',
    stepHover: 'hover:border-[#C8B08A] hover:bg-white',
    stepTime: 'text-[#8C6A36]',
    primaryCta:
      'bg-[#11100E] text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] hover:bg-[#332E28]',
  },
  cyan: {
    statusBadge: 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]',
    labelAccent: 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832]',
    stepHover: 'hover:border-[#C8B08A] hover:bg-white',
    stepTime: 'text-[#1F5C46]',
    primaryCta:
      'bg-[#11100E] text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] hover:bg-[#332E28]',
  },
  holo: {
    statusBadge: 'border-[#C8B08A]/50 bg-[#FAF8F3] text-[#8C6A36]',
    labelAccent: 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832]',
    stepHover: 'hover:border-[#C8B08A] hover:bg-white',
    stepTime: 'text-[#8C6A36]',
    primaryCta:
      'bg-[#11100E] text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] hover:bg-[#332E28]',
  },
  emerald: {
    statusBadge: 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]',
    labelAccent: 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832]',
    stepHover: 'hover:border-[#C8B08A] hover:bg-white',
    stepTime: 'text-[#1F5C46]',
    primaryCta:
      'bg-[#11100E] text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] hover:bg-[#332E28]',
  },
};

export function AiLabsSection({
  onOpenProjectDemo,
  onOpenCaseStudy,
  onSelectInquiry,
}: AiLabsSectionProps) {
  const darkStarkProject = FLAGSHIP_PROJECTS.find(
    (p) => p.id === 'dark-stark-smm',
  );
  const darkStarkIndex = FLAGSHIP_PROJECTS.findIndex(
    (p) => p.id === 'dark-stark-smm',
  );
  const primaryVideoProjects =
    darkStarkIndex >= 0
      ? FLAGSHIP_PROJECTS.slice(0, darkStarkIndex).filter(
          (p) => p.id !== 'dark-stark-smm',
        )
      : FLAGSHIP_PROJECTS.filter((p) => p.id !== 'dark-stark-smm');
  const secondaryVideoProjects =
    darkStarkIndex >= 0
      ? FLAGSHIP_PROJECTS.slice(darkStarkIndex + 1).filter(
          (p) => p.id !== 'dark-stark-smm',
        )
      : [];

  const renderVideoProjectCard = (project: FlagshipProject) => {
    const theme = CARD_THEME[project.accentTheme];

    return (
      <SpotlightCard
        key={project.id}
        as="article"
        accent={project.spotlightAccent}
        className="scroll-mt-28 p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 sm:p-7"
      >
        <div className="flex h-full flex-col gap-6 sm:grid sm:grid-cols-[224px_1fr] sm:items-start">
          {/* Left: Double-Bezel Porcelain Showcase Frame around 9:16 Phone + Exact Label */}
          <div className="flex flex-col items-center">
            <div className="porcelain-media-frame w-full max-w-[248px] overflow-hidden">
              <div className="porcelain-glare-sweep" aria-hidden="true" />
              <div className="flex justify-center overflow-hidden rounded-[18px] bg-[#141210] p-1">
                <ObsidianPhoneFrame
                  projectName={project.name}
                  youtubeUrl={project.youtubeUrl ?? ''}
                  fallbackImage={project.fallbackImage}
                  accentTheme={project.accentTheme}
                  isPlaying={false}
                  onPlayClick={() => onOpenProjectDemo(project, 0, true)}
                  size="card"
                />
              </div>
            </div>

            {/* Exact Required Label Directly Below Media */}
            <div
              className={`mt-3.5 w-full max-w-[248px] rounded-xl border px-3 py-2 text-center ${theme.labelAccent}`}
            >
              <p className="text-[10.5px] font-semibold leading-snug tracking-wide">
                {project.exactMediaLabel}
              </p>
            </div>
          </div>

          {/* Right: Project Overview, Interactive Chapter Jump Pills, Case Study & Demo CTAs */}
          <div className="flex h-full min-w-0 flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-[#3D3832] tabular-nums">
                PROJECT {project.orderNumber}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider whitespace-nowrap ${theme.statusBadge}`}
              >
                {project.status === 'LIVE DEPLOYED' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1F5C46]" />
                )}
                <span>{project.status}</span>
              </span>
            </div>

            <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#11100E]">
              {project.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#3D3832]">
              {project.summary}
            </p>

            {/* Clickable Step 1-5 Quick-Jump Chapter List */}
            <div className="mt-4">
              <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                Jump to Tour Chapter
              </div>
              <div className="flex flex-col gap-1.5">
                {project.chapters.map((chapter, chapterIdx) => (
                  <button
                    key={`${project.id}-card-step-${chapter.step}`}
                    type="button"
                    onClick={() =>
                      onOpenProjectDemo(project, chapterIdx, true)
                    }
                    className={`flex min-h-[38px] items-center justify-between gap-2 rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-2 text-left transition-all duration-150 cursor-pointer active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${theme.stepHover}`}
                  >
                    <span className="min-w-0 truncate text-xs font-medium text-[#11100E]">
                      <span className="font-mono text-[11px] text-[#3D3832]">
                        {chapter.step}.{' '}
                      </span>
                      {chapter.title}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[11px] font-semibold tabular-nums ${theme.stepTime}`}
                    >
                      {formatTimestamp(chapter.seconds)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stack Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-2.5 py-0.5 font-mono text-[10.5px] text-[#3D3832]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-auto pt-5">
              <div className="flex flex-col gap-2.5 border-t border-[#E7E1D6] pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenProjectDemo(project, 0, false)}
                    className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${theme.primaryCta}`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Inspect &amp; Watch Tour</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Launch ${project.name} live website`}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#11100E] transition-all hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8C6A36]" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                >
                  <Layers className="h-3.5 w-3.5 text-[#8C6A36]" aria-hidden="true" />
                  <span>View Architecture / Case Study</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    );
  };

  return (
    <section
      id="ai-labs"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-[#8C6A36] uppercase">
                Flagship Builds &amp; Interactive Product Tours
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] leading-[1.1] text-[#11100E] sm:text-5xl">
                Production Systems &mdash;{' '}
                <em className="italic text-[#8C6A36]">Product Tours</em>
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium leading-[1.6] text-[#3D3832]">
              Explore live production architecture, tap any 9:16 mobile frame,
              or open the slide-over Architecture &amp; Case Study drawer.
            </p>
          </div>

          {/* VERY TOP OF PROJECTS: Featured Civic Intelligence PWA — Locality */}
          <div className="mb-7">
            <LocalityIndexSpotlightCard onSelectInquiry={onSelectInquiry} />
          </div>

          {/* Featured Client-Side Forensic Scanner — LabelTruth */}
          <div className="mb-7">
            <LabelTruthSpotlightCard onSelectInquiry={onSelectInquiry} />
          </div>

          {/* Live Featured SaaS Build: Tarak Verse Voice Studio */}
          <div className="mb-7">
            <VoiceStudioSpotlightCard onSelectInquiry={onSelectInquiry} />
          </div>

          {/* Built Apps: Production Systems / Product Tours (TARAKVERSE AI, J.A.R.V.I.S. AI, Dark Stark SMM, JHON AI) */}
          <div id="built-apps" className="scroll-mt-24">
            {/* Primary AI Video Demo Project Cards (TarakVerse AI, J.A.R.V.I.S. AI) */}
            {primaryVideoProjects.length > 0 && (
              <div className="mb-7 grid grid-cols-1 gap-7 lg:grid-cols-2">
                {primaryVideoProjects.map(renderVideoProjectCard)}
              </div>
            )}

            {/* Flagship Live Production Showcase Card (Dark Stark SMM) */}
            {darkStarkProject && (
              <DarkStarkShowcaseCard
                project={darkStarkProject}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            )}

            {/* Additional AI Video Demo Project Cards */}
            {secondaryVideoProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                {secondaryVideoProjects.map(renderVideoProjectCard)}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
