import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CreditCard,
  ExternalLink,
  Globe,
  Package,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import CrunchxPouch3DStage from './CrunchxPouch3DStage';
import { SpotlightCard } from './SpotlightCard';

const CRUNCHX_LIVE_URL = 'https://crunchxdemo.pages.dev/';

interface CrunchxHighlight {
  id: string;
  label: string;
  description: string;
  specLabel: string;
  accent: 'cyan' | 'pink';
  icon: 'box' | 'scan' | 'package' | 'shield';
}

const CRUNCHX_HIGHLIGHTS: CrunchxHighlight[] = [
  {
    id: 'product-stage',
    label: '360° 3D Product Stage',
    description:
      'Real-time 2K foil pouch rotation, flavor switching, and 1.85x close-up zoom.',
    specLabel: 'WebGL 2K PBR Packaging · 1.85x Optical Zoom',
    accent: 'cyan',
    icon: 'box',
  },
  {
    id: 'xray-scanner',
    label: 'Kettle X-Ray Scanner',
    description:
      'Interactive laser slider revealing inside product craftsmanship.',
    specLabel: 'Real-Time Shader Clip Plane · Laser HUD',
    accent: 'pink',
    icon: 'scan',
  },
  {
    id: 'collectors-vault',
    label: "Collector's Vault & Physics Cart",
    description:
      '3-pack bundle builder with kinetic vault drop and burst animations.',
    specLabel: 'Kinetic Bundle Builder · Motion Physics',
    accent: 'cyan',
    icon: 'package',
  },
  {
    id: 'admin-os',
    label: 'Full Admin OS & Checkout',
    description:
      'Live inventory/order management, GST invoices, PIN checker, and Shiprocket tracking.',
    specLabel: 'End-to-End D2C Operations · GST + Shiprocket',
    accent: 'pink',
    icon: 'shield',
  },
];

const STUDIO_CAPABILITIES = [
  {
    id: 'interactive-3d-d2c',
    title: 'Interactive 3D Product & D2C Websites',
    description:
      'Custom 3D WebGL packaging, 360° spin & zoom stages, and high-converting storefronts like crunchxdemo.pages.dev.',
    accent: 'cyan' as const,
    icon: Box,
  },
  {
    id: 'modern-business-saas',
    title: 'Modern Business & SaaS Websites',
    description:
      'Fast, responsive dark-mode websites, landing pages, and custom web applications tailored to your brand.',
    accent: 'pink' as const,
    icon: Globe,
  },
  {
    id: 'fullstack-store-payments',
    title: 'Full-Stack Store & Payment Integration',
    description:
      'Custom admin dashboards, UPI/Razorpay & Stripe checkout, order tracking, and mobile-first optimization.',
    accent: 'blue' as const,
    icon: CreditCard,
  },
];

const HIGHLIGHT_ICONS = {
  box: Box,
  scan: ScanLine,
  package: Package,
  shield: ShieldCheck,
};

interface Tarak3DStudioSectionProps {
  embedded?: boolean;
}

export function Tarak3DStudioSection({ embedded = false }: Tarak3DStudioSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>(
    CRUNCHX_HIGHLIGHTS[0].id,
  );

  const activeHighlight =
    CRUNCHX_HIGHLIGHTS.find((item) => item.id === activeTabId) ??
    CRUNCHX_HIGHLIGHTS[0];
  const ActiveHighlightIcon = HIGHLIGHT_ICONS[activeHighlight.icon];

  const crunchxShowcaseCard = (
    <SpotlightCard accent="pink" className={embedded ? 'p-6 sm:p-8 lg:p-10' : 'mt-10 p-6 sm:p-8 lg:p-10'}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left 5 Columns: Double-Bezel Porcelain Frame around Live Interactive 3D WebGL Foil Pouch Stage */}
        <div className="flex flex-col lg:col-span-5">
          <div className="porcelain-media-frame relative flex flex-1 flex-col overflow-hidden">
            <div className="porcelain-glare-sweep" aria-hidden="true" />
            <div className="relative flex-1 overflow-hidden rounded-[18px] bg-[#141210] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
              <CrunchxPouch3DStage activeTabId={activeTabId} />

              {/* Top Live Flagship Status Badge */}
              <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A87A]/50 bg-[#11100E]/92 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5A87A]" />
                  <span>LIVE 3D WEBGL</span>
                </span>
              </div>

              {/* Bottom Live Domain Overlay */}
              <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-center justify-between gap-2 rounded-full border border-white/25 bg-white/95 px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_10px_24px_rgba(0,0,0,0.3)]">
                <a
                  href={CRUNCHX_LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs font-medium text-[#11100E] transition-colors hover:text-[#8C6A36] whitespace-nowrap"
                >
                  <span>crunchxdemo.pages.dev</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#C5A87A]" aria-hidden="true" />
                </a>
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#1F5C46] uppercase whitespace-nowrap">
                  3D D2C
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right 7 Columns: Flagship Details, Interactive Highlight Pills & CTAs */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-[#C8B08A]/45 bg-[#FAF8F3] px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#8C6A36]">
                LIVE 3D WEBGL FLAGSHIP &bull; D2C E-COMMERCE
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#11100E] sm:text-3xl">
              CRUNCHX &mdash; Interactive 3D Kettle-Cooked Snack Store
            </h3>

            {/* Clickable Interactive Highlight Pills (Tabs) */}
            <div className="mt-6">
              <div className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                Explore Interactive Features
              </div>
              <div
                role="tablist"
                aria-label="CRUNCHX 3D Storefront Highlights"
                className="grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                {CRUNCHX_HIGHLIGHTS.map((item) => {
                  const isActive = item.id === activeHighlight.id;
                  const Icon = HIGHLIGHT_ICONS[item.icon];

                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(item.id)}
                      className={`flex min-h-[46px] items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                        isActive
                          ? 'border-[#1F1C18] bg-[#11100E] text-white shadow-[0_8px_18px_rgba(31,28,24,0.14)]'
                          : 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832] hover:border-[#C8B08A] hover:bg-white hover:text-[#11100E]'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive ? 'text-[#C8B08A]' : 'text-[#8C6A36]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Highlight Readout Panel */}
            <div
              role="tabpanel"
              className="mt-4 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <ActiveHighlightIcon
                    className="h-4 w-4 text-[#8C6A36]"
                    aria-hidden="true"
                  />
                  <span className="font-display text-base font-semibold text-[#11100E]">
                    {activeHighlight.label}
                  </span>
                </div>
                <span className="font-mono text-[10.5px] text-[#3D3832]">
                  {activeHighlight.specLabel}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#3D3832]">
                {activeHighlight.description}
              </p>
            </div>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <a
              href={CRUNCHX_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,28,24,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <span>Explore Live 3D Build</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-6 py-3 text-sm font-semibold text-[#11100E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
            >
              <span>Order a Custom Website</span>
              <ArrowRight className="h-4 w-4 text-[#8C6A36]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );

  if (embedded) {
    return (
      <div id="tarak3d-studio" className="scroll-mt-24">
        {crunchxShowcaseCard}
      </div>
    );
  }

  return (
    <section
      id="tarak3d-studio"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 1. Studio Divider & Header */}
          <div className="flex flex-col items-center text-center">
            <div className="flex w-full items-center gap-4">
              <div
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C8B08A]/70 to-[#E7E1D6]"
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#8C6A36] shadow-sm">
                TARAK3D WEB &amp; 3D STUDIO &bull; CUSTOM BRAND BUILDS
              </span>
              <div
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8B08A]/70 to-[#E7E1D6]"
              />
            </div>

            <h2 className="mt-7 max-w-3xl font-display text-3xl font-semibold tracking-[-0.02em] leading-[1.1] text-[#11100E] sm:text-4xl lg:text-[3rem]">
              We Also Build High-Converting{' '}
              <span className="italic text-[#8C6A36]">
                2D &amp; 3D Websites
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm font-medium leading-[1.6] text-[#3D3832] sm:text-base">
              From sleek modern business websites to interactive 3D WebGL D2C
              {' '}storefronts&mdash;engineered from scratch to turn visitors into paying customers.
            </p>
          </div>

          {/* 2. Featured Live 3D Flagship Showcase Card ("CRUNCHX 3D D2C Storefront") */}
          {crunchxShowcaseCard}

          {/* 3. Web & 3D Development Capabilities Grid */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {STUDIO_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;

              return (
                <SpotlightCard
                  key={cap.id}
                  accent={cap.accent}
                  className="p-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#11100E]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D3832]">
                      {cap.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
