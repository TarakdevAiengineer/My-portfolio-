import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { id: 'tarak3d-studio', index: '01', label: 'Flagship', micro: 'INTERACTIVE 3D', href: '#tarak3d-studio' },
  { id: 'ai-labs', index: '02', label: 'Deployed', micro: 'LIVE SYSTEMS', href: '#ai-labs' },
  { id: 'templates', index: '03', label: 'Websites', micro: 'CUSTOM BUILT', href: '#templates' },
  { id: 'pricing', index: '04', label: 'Pricing', micro: 'FROM ₹10K', href: '#pricing' },
  { id: 'estimator', index: '05', label: 'Estimate', micro: 'SCOPE BUILDER', href: '#estimator' },
  { id: 'contact', index: '06', label: 'Contact', micro: 'DIRECT', href: '#contact' },
] as const;

type SectionId = (typeof NAV_LINKS)[number]['id'];

interface MorphingToggleProps {
  open: boolean;
  onToggle: () => void;
}

function MorphingMenuButton({ open, onToggle }: MorphingToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-nav-overlay"
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] transition-colors duration-200 hover:border-[#38bdf8]/45 hover:bg-white/[0.06] active:scale-[0.96] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
    >
      <span
        aria-hidden="true"
        className="relative flex h-4 w-[18px] items-center justify-end"
      >
        <span
          className={`absolute right-0 h-[1.5px] rounded-full bg-[#F8FAFC] transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open
              ? 'w-[18px] translate-y-0 rotate-45'
              : 'w-[18px] -translate-y-[3.5px] rotate-0'
          }`}
        />
        <span
          className={`absolute right-0 h-[1.5px] rounded-full bg-[#F8FAFC] transition-all duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open
              ? 'w-[18px] translate-y-0 -rotate-45'
              : 'w-[12px] translate-y-[3.5px] rotate-0'
          }`}
        />
      </span>
    </button>
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('tarak3d-studio');
  const closeTimerRef = useRef<number | null>(null);

  // Track active page section via IntersectionObserver + scroll position fallback
  useEffect(() => {
    const sectionElements = NAV_LINKS.map((link) => ({
      id: link.id,
      el: document.getElementById(link.id),
    })).filter((entry): entry is { id: SectionId; el: HTMLElement } => Boolean(entry.el));

    if (sectionElements.length === 0) return;

    const visibleMap = new Map<SectionId, number>();

    const updateFromScroll = () => {
      const scrollY = window.scrollY;
      const offset = 180;
      let current: SectionId = sectionElements[0].id;

      for (const { id, el } of sectionElements) {
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + offset >= top) {
          current = id;
        }
      }

      // If near the very bottom of the page, mark Contact ("Direct") active
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleMap.set(id, entry.intersectionRatio);
          } else {
            visibleMap.delete(id);
          }
        }

        if (visibleMap.size > 0) {
          let bestId: SectionId | null = null;
          let bestRatio = -1;
          for (const [id, ratio] of visibleMap.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) {
            setActiveSection(bestId);
          }
        }
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    for (const { el } of sectionElements) {
      observer.observe(el);
    }

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateFromScroll);
    };
  }, []);

  // Lock body scroll while overlay is open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleMobileNavigate = useCallback((href: string, sectionId?: SectionId) => {
    if (sectionId) {
      setActiveSection(sectionId);
    }

    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }

    // Brief tactile feedback window so active highlight registers cleanly before closing
    closeTimerRef.current = window.setTimeout(() => {
      setMobileMenuOpen(false);
      document.body.style.overflow = '';

      const targetId = href.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        if (!targetId || targetId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }, 90);
  }, []);

  const mobileOverlay = (
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          id="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#05070B]/[0.98] backdrop-blur-2xl antialiased md:hidden"
        >
          {/* Ultra-Subtle Architectural Hairline Grid Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:44px_44px]"
          />

          {/* Top Header Bar inside Overlay */}
          <div className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b border-white/[0.07] px-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavigate('#top');
              }}
              className="inline-flex shrink-0 items-center rounded-md font-display text-lg font-bold tracking-tight whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <span className="text-white">TAARAK</span>
              <span className="text-[#38bdf8]">.DEV</span>
            </a>

            <MorphingMenuButton
              open={mobileMenuOpen}
              onToggle={() => setMobileMenuOpen(false)}
            />
          </div>

          {/* Architectural Editorial Navigation Rows (Zero Clipped Descenders + Active Highlight) */}
          <nav
            aria-label="Primary Mobile Navigation"
            className="relative z-10 flex flex-1 flex-col justify-center overflow-y-auto py-3"
          >
            <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;

                return (
                  <div key={link.href} className="py-1">
                    <motion.a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleMobileNavigate(link.href, link.id);
                      }}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.03 + idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`group relative mx-3 flex min-h-[58px] items-center justify-between gap-3 rounded-xl px-4 py-2 transition-colors duration-150 active:bg-sky-400/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                        isActive
                          ? 'border border-[rgba(56,189,248,0.30)] bg-sky-400/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_24px_-12px_rgba(56,189,248,0.45)]'
                          : 'border border-transparent hover:bg-white/[0.04]'
                      }`}
                    >
                      {/* Glowing 2px Cyan Left Indicator Bar for Active Row */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2.5 bottom-2.5 left-0 w-[2px] rounded-full bg-[#38bdf8] shadow-[0_0_12px_#38bdf8]"
                        />
                      )}

                      <span className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono text-[11px] font-medium tracking-[0.06em] tabular-nums transition-colors duration-150 ${
                            isActive
                              ? 'text-[#38bdf8]'
                              : 'text-[#38bdf8]/70 group-hover:text-[#38bdf8]'
                          }`}
                        >
                          {link.index}
                        </span>
                        <span
                          className={`font-display py-1.5 text-[24px] font-medium leading-[1.35] tracking-[-0.03em] antialiased transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] min-[390px]:text-[26px] ${
                            isActive
                              ? 'translate-x-[4px] text-[#38bdf8]'
                              : 'text-[#F8FAFC] group-hover:translate-x-[6px] group-hover:text-[#38bdf8] group-active:translate-x-[6px] group-active:text-[#38bdf8]'
                          }`}
                        >
                          {link.label}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2">
                        <span
                          className={`font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-colors duration-150 ${
                            isActive
                              ? 'text-[#38bdf8]'
                              : 'text-[rgba(148,163,184,0.5)] group-hover:text-slate-300'
                          }`}
                        >
                          {link.micro}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive
                              ? 'text-[#38bdf8]'
                              : 'text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38bdf8] group-active:text-[#38bdf8]'
                          }`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </span>
                    </motion.a>
                  </div>
                );
              })}
            </div>
          </nav>

          {/* Pinned Bottom Executive Dock */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{
              duration: 0.3,
              delay: 0.16,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 shrink-0 border-t border-white/[0.08] bg-[#05070B] px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
          >
            {/* Status Line */}
            <div className="mb-3.5 flex items-center justify-center gap-2">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-slate-400 uppercase">
                WORLDWIDE &bull; SELECT PROJECTS ONLY
              </span>
            </div>

            {/* Luxury Monochrome CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavigate('#contact', 'contact');
              }}
              className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#F8FAFC] px-5 font-display text-sm font-semibold text-[#05070B] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_28px_-12px_rgba(248,250,252,0.28)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white hover:shadow-[0_0_28px_rgba(248,250,252,0.24)] active:scale-[0.985] active:shadow-[0_0_32px_rgba(248,250,252,0.34)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070B]"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <div className="mt-3 text-center">
              <a
                href="mailto:tarakdevp@gmail.com"
                className="inline-block font-mono text-[11px] tracking-[0.04em] text-slate-400 transition-colors duration-150 hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                tarakdevp@gmail.com
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.08] bg-[#05070B]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:gap-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex shrink-0 items-center rounded-md font-display text-lg font-bold tracking-tight whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          >
            <span className="text-white">TAARAK</span>
            <span className="text-[#38bdf8]">.DEV</span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 md:flex lg:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-sm text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 lg:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                    isActive
                      ? 'text-[#38bdf8]'
                      : 'text-slate-300 hover:text-[#38bdf8]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Primary Action & Precision Morphing Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveSection('contact')}
              className="hidden min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#38bdf8] px-4 py-2 text-xs font-semibold text-[#05070B] transition-colors duration-150 hover:bg-[#7dd3fc] whitespace-nowrap shrink-0 sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <MorphingMenuButton
              open={mobileMenuOpen}
              onToggle={() => setMobileMenuOpen((prev) => !prev)}
            />
          </div>
        </div>
      </header>

      {typeof document !== 'undefined' &&
        createPortal(mobileOverlay, document.body)}
    </>
  );
}
