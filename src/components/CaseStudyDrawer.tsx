import { useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Play,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FlagshipProject, ProjectAccentTheme } from '../data/portfolioData';

interface CaseStudyDrawerProps {
  project: FlagshipProject | null;
  onClose: () => void;
  onWatchDemo: (project: FlagshipProject) => void;
}

const DRAWER_THEME: Record<
  ProjectAccentTheme,
  {
    badge: string;
    sectionAccent: string;
    primaryCta: string;
    stepNum: string;
  }
> = {
  pink: {
    badge: 'border-[#C8B08A]/50 bg-[#FAF8F3] text-[#8C6A36]',
    sectionAccent: 'text-[#8C6A36]',
    primaryCta: 'bg-[#11100E] text-white hover:bg-[#332E28]',
    stepNum: 'text-[#8C6A36]',
  },
  cyan: {
    badge: 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]',
    sectionAccent: 'text-[#1F5C46]',
    primaryCta: 'bg-[#11100E] text-white hover:bg-[#332E28]',
    stepNum: 'text-[#1F5C46]',
  },
  holo: {
    badge: 'border-[#C8B08A]/50 bg-[#FAF8F3] text-[#8C6A36]',
    sectionAccent: 'text-[#8C6A36]',
    primaryCta: 'bg-[#11100E] text-white hover:bg-[#332E28]',
    stepNum: 'text-[#8C6A36]',
  },
  emerald: {
    badge: 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]',
    sectionAccent: 'text-[#1F5C46]',
    primaryCta: 'bg-[#11100E] text-white hover:bg-[#332E28]',
    stepNum: 'text-[#1F5C46]',
  },
};

export function CaseStudyDrawer({
  project,
  onClose,
  onWatchDemo,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleBuildSimilar = () => {
    onClose();
    window.setTimeout(() => {
      const target =
        document.getElementById('estimator') ??
        document.getElementById('contact');
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const handleOpenDemo = () => {
    if (!project) return;
    const selected = project;
    onClose();
    onWatchDemo(selected);
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#11100E]/40 backdrop-blur-sm"
          />

          {/* Slide-Over Pearl Editorial Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#E7E1D6] bg-[#FFFDF9] shadow-[-20px_0_60px_rgba(31,28,24,0.16)]"
          >
            {/* Sticky Drawer Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E1D6] bg-white px-5 py-5 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                    Architecture &amp; Case Study
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                      project.status === 'LIVE DEPLOYED'
                        ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]'
                        : DRAWER_THEME[project.accentTheme].badge
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3
                  id="case-study-drawer-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#11100E]"
                >
                  {project.name}
                </h3>
                <p className="mt-1 text-xs text-[#3D3832]">
                  {project.exactMediaLabel}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DDD5C7] bg-[#F7F4EE] text-[#11100E] transition-colors hover:border-[#C8B08A] hover:bg-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {/* 1. Project Overview & Core Goal */}
              <div>
                <div
                  className={`flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase ${
                    DRAWER_THEME[project.accentTheme].sectionAccent
                  }`}
                >
                  <Target className="h-4 w-4" aria-hidden="true" />
                  <span>01. Project Overview &amp; Core Goal</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#11100E] sm:text-[15px]">
                  {project.caseStudy.coreGoal}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3D3832]">
                  {project.summary}
                </p>
              </div>

              {/* 2. Technical Stack Badges */}
              <div className="mt-7 border-t border-[#E7E1D6] pt-6">
                <div className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                  02. Technical Stack
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E7E1D6] bg-white px-3 py-1.5 font-mono text-xs text-[#3D3832]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3. Engineering & Security Highlights */}
              <div className="mt-7 border-t border-[#E7E1D6] pt-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#1F5C46] uppercase">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>03. Security &amp; Edge Isolation</span>
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {project.caseStudy.securityHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-2xl border border-[#1F5C46]/20 bg-[#1F5C46]/[0.05] px-4 py-3 text-sm leading-relaxed text-[#11100E]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C46]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Architecture & System Pipeline */}
              <div className="mt-7 border-t border-[#E7E1D6] pt-6">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>04. Engineering Highlights &amp; Pipeline</span>
                </div>

                <ul className="mt-3.5 space-y-2.5">
                  {project.caseStudy.engineeringHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3D3832]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A7D50]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <ol className="mt-4 space-y-2">
                  {project.architecturePipeline.map((stage, i) => (
                    <li
                      key={stage}
                      className="flex items-start gap-3 rounded-xl border border-[#E7E1D6] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#11100E]"
                    >
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          DRAWER_THEME[project.accentTheme].stepNum
                        }`}
                      >
                        0{i + 1}
                      </span>
                      <span>{stage}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Sticky Bottom Direct Actions */}
            <div className="border-t border-[#E7E1D6] bg-white px-4 py-3 sm:px-7 sm:py-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-2.5">
                <button
                  type="button"
                  onClick={handleBuildSimilar}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer active:scale-[0.97] whitespace-nowrap sm:flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                    DRAWER_THEME[project.accentTheme].primaryCta
                  }`}
                >
                  <span>Build Something Similar</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  className={`grid gap-2 sm:flex sm:shrink-0 ${
                    project.youtubeUrl && project.liveUrl
                      ? 'grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {project.youtubeUrl && (
                    <button
                      type="button"
                      onClick={handleOpenDemo}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#11100E] transition-all hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] cursor-pointer whitespace-nowrap sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current text-[#8C6A36]" aria-hidden="true" />
                      <span>Watch Tour</span>
                    </button>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#11100E] transition-all hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#8C6A36]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
