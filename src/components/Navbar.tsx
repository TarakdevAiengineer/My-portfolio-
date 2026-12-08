import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

const NAV_LINKS = [
  { id: 'tarak3d-studio', index: '01', label: 'Flagship', micro: 'INTERACTIVE 3D', href: '#tarak3d-studio' },
  { id: 'ai-labs', index: '02', label: 'Deployed', micro: 'LIVE PRODUCTION', href: '#ai-labs' },
  { id: 'built-apps', index: '03', label: 'Built Apps', micro: 'PROJECTS', href: '#built-apps' },
  { id: 'templates', index: '04', label: 'Websites', micro: 'CUSTOM BUILT', href: '#templates' },
  { id: 'pricing', index: '05', label: 'Pricing', micro: 'FROM ₹10K', href: '#pricing' },
  { id: 'estimator', index: '06', label: 'Estimate', micro: 'SCOPE BUILDER', href: '#estimator' },
  { id: 'contact', index: '07', label: 'Contact', micro: 'DIRECT', href: '#contact' },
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
      className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DDD5C7] bg-[#F7F4EE] transition-all duration-200 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18]"
    >
      <span
        aria-hidden="true"
        className="relative flex h-4 w-[18px] items-center justify-end"
      >
        <span
          className={`absolute right-0 h-[1.5px] rounded-full bg-[#1F1C18] transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open
              ? 'w-[18px] translate-y-0 rotate-45'
              : 'w-[18px] -translate-y-[3.5px] rotate-0'
          }`}
        />
        <span
          className={`absolute right-0 h-[1.5px] rounded-full bg-[#1F1C18] transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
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

  useEffect(() => {
    const sectionElements = NAV_LINKS.map((link) => ({
      id: link.id,
      el: document.getElementById(link.id),
    })).filter((entry): entry is { id: SectionId; el: HTMLElement } => Boolean(entry.el));

    if (sectionElements.length === 0) return;

    const resolveActiveSection = () => {
      const scrollY = window.scrollY;
      const offset = 180;
      let current: SectionId = sectionElements[0].id;

      for (const { id, el } of sectionElements) {
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + offset >= top) {
          current = id;
        }
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    const observer = new IntersectionObserver(
      () => {
        resolveActiveSection();
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0, 0.1, 0.35, 0.6],
      },
    );

    for (const { el } of sectionElements) {
      observer.observe(el);
    }

    resolveActiveSection();
    window.addEventListener('scroll', resolveActiveSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', resolveActiveSection);
    };
  }, []);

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
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#F7F4EE]/[0.98] backdrop-blur-2xl antialiased md:hidden"
        >
          {/* Subtle Warm Linen Editorial Grid Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(31,28,24,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(31,28,24,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"
          />

          {/* Top Header Bar inside Overlay */}
          <div className="relative z-10 flex h-16 shrink-0 items-center justify-between border-b border-[#E7E1D6] bg-[#FFFDF9]/90 px-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavigate('#top');
              }}
              className="inline-flex shrink-0 items-center rounded-md font-display text-xl font-semibold tracking-[-0.02em] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <span className="text-[#11100E]">TARAK</span>
              <span className="italic text-[#8C6A36]">.DEV</span>
            </a>

            <MorphingMenuButton
              open={mobileMenuOpen}
              onToggle={() => setMobileMenuOpen(false)}
            />
          </div>

          {/* Editorial Navigation Rows (7 Items, Zero Clipped Descenders + Active Highlight) */}
          <nav
            aria-label="Primary Mobile Navigation"
            className="relative z-10 flex flex-1 flex-col justify-center overflow-y-auto py-1.5"
          >
            <div className="divide-y divide-[#E7E1D6] border-y border-[#E7E1D6]">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;

                return (
                  <div key={link.href} className="overflow-visible py-0.5">
                    <motion.a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleMobileNavigate(link.href, link.id);
                      }}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.025 + idx * 0.03,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`group relative mx-3 flex items-center justify-between gap-3 overflow-visible rounded-xl px-4 py-2.5 transition-all duration-150 active:scale-[0.985] active:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] ${
                        isActive
                          ? 'border border-[#C8B08A] bg-white shadow-[0_8px_22px_rgba(31,28,24,0.06)]'
                          : 'border border-transparent hover:bg-white/70'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2.5px] rounded-full bg-[#1F1C18]"
                        />
                      )}

                      <span className="flex items-baseline gap-3 overflow-visible">
                        <span
                          className={`font-mono text-xs font-medium tracking-[0.06em] tabular-nums transition-colors duration-150 ${
                            isActive
                              ? 'text-[#8C6A36]'
                              : 'text-[#575047] group-hover:text-[#8C6A36]'
                          }`}
                        >
                          {link.index}
                        </span>
                        <span
                          className={`overflow-visible font-display py-0.5 text-[24px] font-semibold leading-[1.35] tracking-[-0.02em] antialiased transition-colors duration-200 ${
                            isActive
                              ? 'text-[#11100E]'
                              : 'text-[#11100E] group-hover:text-[#8C6A36]'
                          }`}
                        >
                          {link.label}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2">
                        <span
                          className={`font-mono text-[11px] font-medium tracking-[0.1em] uppercase transition-colors duration-150 ${
                            isActive
                              ? 'text-[#1F5C46]'
                              : 'text-[#575047] group-hover:text-[#11100E]'
                          }`}
                        >
                          {link.micro}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-colors duration-200 ${
                            isActive
                              ? 'text-[#11100E]'
                              : 'text-[#575047] group-hover:text-[#11100E]'
                          }`}
                          strokeWidth={1.75}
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
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 shrink-0 border-t border-[#E7E1D6] bg-[#FFFDF9] px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            {/* Status Line */}
            <div className="mb-3 flex items-center justify-center gap-2">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3D6B59] opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3D6B59]" />
              </span>
              <span className="font-mono text-[10px] font-medium tracking-[0.13em] text-[#6B655D] uppercase">
                WORLDWIDE &bull; SELECT PROJECTS ONLY
              </span>
            </div>

            {/* Primary Solid Charcoal CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNavigate('#contact', 'contact');
              }}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1F1C18] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,28,24,0.14)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF9]"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <div className="mt-2.5 text-center">
              <a
                href="mailto:tarakdevp@gmail.com"
                className="inline-block font-mono text-[11px] tracking-[0.04em] text-[#6B655D] transition-colors duration-150 hover:text-[#1F1C18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18]"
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
      <header className="fixed top-0 inset-x-0 z-40 border-b border-[#E7E0D4] bg-[#FFFEFB]/[0.94] shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_1px_2px_rgba(17,16,14,0.04),0_10px_28px_-12px_rgba(17,16,14,0.07)] backdrop-blur-[10px]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:gap-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex shrink-0 items-center rounded-md font-display text-2xl font-semibold tracking-[-0.02em] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
          >
            <span className="text-[#11100E]">TARAK</span>
            <span className="italic text-[#8C6A36]">.DEV</span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-3 md:flex lg:gap-5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 lg:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                    isActive
                      ? 'bg-white text-[#11100E] shadow-[inset_0_1px_0_rgba(255,255,255,0.98),inset_0_0_0_1px_rgba(220,210,194,0.95),0_2px_8px_rgba(17,16,14,0.05)]'
                      : 'text-[#3D3832] hover:text-[#11100E]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Primary Action & Morphing Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveSection('contact')}
              className="hidden min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#11100E] px-4 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_-6px_rgba(17,16,14,0.28)] transition-colors duration-200 hover:bg-[#26231F] active:scale-[0.98] whitespace-nowrap shrink-0 sm:inline-flex lg:px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0"
                strokeWidth={1.85}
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
