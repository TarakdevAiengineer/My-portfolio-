import {
  ArrowUpRight,
  BadgeCheck,
  Headphones,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../data/portfolioData';
import {
  ObsidianServiceCard,
  type ObsidianCardAccent,
} from './flagship-previews/SurfaceCard';

interface TrustPillar {
  id: string;
  title: string;
  text: string;
  accent: ObsidianCardAccent;
  icon: typeof ShieldCheck;
}

const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'uncompromised-quality',
    title: 'Uncompromised Quality',
    text: 'Every website is cleanly built, mobile-tested, and speed-optimized so your business looks sharp and credible on every phone and desktop.',
    accent: 'cyan',
    icon: ShieldCheck,
  },
  {
    id: 'direct-responsive-support',
    title: 'Direct, Responsive Support',
    text: 'No middlemen or agency delays. You communicate directly with Tarak on WhatsApp for quick updates, fixes, and guidance.',
    accent: 'blue',
    icon: Headphones,
  },
  {
    id: 'transparent-pricing',
    title: 'Transparent Pricing & Zero Hidden Fees',
    text: 'Clear upfront quotes with honest timelines, free cloud hosting setup on starter sites, and zero recurring commissions on your orders.',
    accent: 'cyan',
    icon: BadgeCheck,
  },
  {
    id: 'post-launch-care',
    title: 'Post-Launch Care & Long-Term Trust',
    text: "We don't disappear after launch—enjoy smooth handover, post-launch bug support, and fast same-day updates whenever your business grows.",
    accent: 'blue',
    icon: Zap,
  },
];

export function ClientTrustSection() {
  const whatsappStartHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(CONTACT_INFO.defaultWhatsappGreeting)}`;

  return (
    <section
      id="client-trust"
      aria-labelledby="client-trust-heading"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle ambient cyan/blue aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[min(90vw,820px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.06)_0%,rgba(59,130,246,0.045)_54%,transparent_76%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#00F0FF] uppercase sm:text-xs">
              Built on Reliability
            </p>
            <h2
              id="client-trust-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-white leading-[1.12] sm:text-4xl lg:text-5xl"
            >
              Why Clients Trust Working With Us
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
              Direct communication, clean craftsmanship, and reliable
              support—from first preview to post-launch growth.
            </p>
          </div>

          {/* Clean 2x2 Desktop / 1-Col Mobile Trust Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const iconAccent =
                pillar.accent === 'cyan'
                  ? 'border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]'
                  : 'border-sky-400/30 bg-sky-400/10 text-sky-300';

              return (
                <ObsidianServiceCard
                  key={pillar.id}
                  accent={pillar.accent}
                  className="p-6"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] ${iconAccent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold tracking-tight text-white sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </ObsidianServiceCard>
              );
            })}
          </div>

          {/* Subtle Hairline Trust Bar */}
          <div className="relative mt-7 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#06080f]/85 px-5 py-4 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] sm:px-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/35 to-transparent"
            />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-medium tracking-wide text-slate-300 sm:text-[13px]">
                Preview Before Final Payment &middot; Direct WhatsApp Support
                &middot; Built in Hyderabad, Serving Clients Everywhere
              </p>
              <a
                href={whatsappStartHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-2xl border border-[#38bdf8]/35 bg-[#38bdf8]/[0.11] px-5 text-xs font-semibold text-sky-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all hover:border-[#38bdf8]/65 hover:bg-[#38bdf8]/[0.2] hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]/75"
              >
                <span>Start Your Project</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
