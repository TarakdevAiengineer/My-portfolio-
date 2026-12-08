import { ArrowRight, Box, Cpu, Globe, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import type { ServiceInquiryPreset } from './ContactSection';
import {
  ObsidianServiceCard,
  type ObsidianCardAccent,
} from './flagship-previews/SurfaceCard';

interface FullStackPackagesSectionProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

interface PackageCardItem {
  id: string;
  tag: string;
  title: string;
  price: string;
  subPrice?: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  projectType: string;
  accent: ObsidianCardAccent;
  signature?: boolean;
  icon: typeof Globe;
}

const PACKAGE_CARDS: PackageCardItem[] = [
  {
    id: 'one-page-website',
    tag: 'FROM ₹10,000',
    title: 'One-Page Website',
    price: '₹10,000 – ₹15,000',
    subPrice: 'Includes 2 Revisions',
    description:
      'High-converting single-page brand, portfolio, or launch website engineered from scratch with fast Cloudflare SSL hosting and direct lead routing.',
    highlights: [
      'Custom responsive mobile-first UI',
      '2 revision rounds included',
      'WhatsApp & email inquiry routing',
    ],
    ctaLabel: 'Start One-Page Site',
    projectType: 'Business & Brand Website',
    accent: 'blue',
    icon: Globe,
  },
  {
    id: 'business-website-multi',
    tag: '5 TO 8 PAGES',
    title: 'Business Website',
    price: '₹25,000 – ₹45,000',
    subPrice: '5 to 8 Custom Pages',
    description:
      'Complete multi-page business storefront or studio site with structured service pages, technical SEO + Schema.org, and crisp brand positioning.',
    highlights: [
      '5 to 8 custom-built pages',
      'Technical SEO & Schema.org setup',
      'Cloudflare Edge speed & security',
    ],
    ctaLabel: 'Build Business Site',
    projectType: 'Business & Brand Website',
    accent: 'cyan',
    icon: Layers,
  },
  {
    id: 'custom-interactive-3d',
    tag: 'MOST POPULAR',
    title: 'Custom Interactive / 3D Site',
    price: '₹50,000 – ₹1,00,000',
    subPrice: 'Booking, Dashboards & 3D',
    description:
      'Interactive booking workflows, custom client dashboards, or real-time 3D WebGL product showcases like CRUNCHX 3D with bespoke motion choreography.',
    highlights: [
      'Interactive 3D / WebGL or booking flows',
      'Custom dashboards & dynamic UI',
      '60fps responsive motion polish',
    ],
    ctaLabel: 'Scope Interactive Build',
    projectType: 'Interactive 3D Brand Showcase',
    accent: 'cyan',
    signature: true,
    icon: Box,
  },
  {
    id: 'web-app-saas-platform',
    tag: 'FULL-STACK SAAS',
    title: 'Web App / SaaS Custom Platform',
    price: '₹1,00,000 – ₹1,50,000+',
    subPrice: 'Production Architecture',
    description:
      'End-to-end SaaS starters and production platforms like Tarak Verse Voice Studio & Dark Stark SMM with Cloudflare Workers, Firebase Auth/DB, and credit/UPI billing.',
    highlights: [
      'Cloudflare Workers API proxy backend',
      'Firebase Auth, Firestore & credit ledgers',
      'Automated UPI / payment gateway ready',
    ],
    ctaLabel: 'Request Architecture Call',
    projectType: 'Full-Stack Web Application',
    accent: 'emerald',
    icon: Cpu,
  },
];

export function TransparentTermsBar() {
  return (
    <div className="relative mt-7 overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#FFFDF9] px-5 py-4 shadow-[0_8px_24px_rgba(31,28,24,0.04)] sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C8B08A]/70 to-transparent"
      />
      <div className="flex flex-col gap-2 text-center sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-4 sm:gap-y-1.5">
        <span className="font-mono text-xs font-semibold text-[#11100E]">
          50% Upfront &bull; 50% On Delivery
        </span>
        <span aria-hidden="true" className="hidden text-[#C8B08A] sm:inline">
          |
        </span>
        <span className="font-mono text-xs text-[#3D3832] tabular-nums">
          Domain &amp; Hosting Setup:{' '}
          <strong className="font-semibold text-[#11100E]">₹2,000</strong>
        </span>
        <span aria-hidden="true" className="hidden text-[#C8B08A] sm:inline">
          |
        </span>
        <span className="font-mono text-xs text-[#3D3832] tabular-nums">
          Monthly Maintenance &amp; Edits:{' '}
          <strong className="font-semibold text-[#11100E]">
            ₹1,500 – ₹5,000/mo
          </strong>
        </span>
      </div>
      <p className="mt-2.5 border-t border-[#E7E1D6] pt-2.5 text-center text-[11px] leading-relaxed text-[#3D3832]">
        All projects start from ₹10,000 with 100% client source-code ownership.
        Third-party domain renewals, cloud/API usage, and payment gateway fees
        stay directly under client accounts.
      </p>
    </div>
  );
}

export function FullStackPackagesSection({
  onSelectInquiry,
}: FullStackPackagesSectionProps) {
  return (
    <section
      id="pricing"
      aria-labelledby="packages-heading"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section Header */}
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8C6A36] uppercase sm:text-xs">
              TRANSPARENT PRICING &mdash; STARTING FROM ₹10,000
            </p>
            <h2
              id="packages-heading"
              className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#11100E] leading-[1.1] sm:text-4xl lg:text-5xl"
            >
              Websites, 3D Showcases &amp; Full-Stack Platforms
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#3D3832] sm:text-base">
              Clear milestone-based tiers with zero recycled templates &mdash; built
              for speed, conversion, and long-term ownership.
            </p>
          </div>

          {/* 4 Aligned Pure White Pricing Cards */}
          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PACKAGE_CARDS.map((pkg) => {
              const Icon = pkg.icon;
              const iconStyle = pkg.signature
                ? 'border-[#C8B08A]/55 bg-[#FAF8F3] text-[#11100E]'
                : 'border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]';

              return (
                <ObsidianServiceCard
                  key={pkg.id}
                  accent={pkg.accent}
                  featured={pkg.signature}
                  className="p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconStyle}`}
                      >
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap ${
                          pkg.signature
                            ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]'
                            : 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832]'
                        }`}
                      >
                        {pkg.tag}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#11100E] leading-snug">
                      {pkg.title}
                    </h3>

                    <div className="mt-3 rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] px-3.5 py-2.5">
                      <div className="font-mono text-sm font-bold text-[#11100E] tabular-nums">
                        {pkg.price}
                      </div>
                      {pkg.subPrice && (
                        <div className="mt-0.5 font-mono text-[10px] text-[#3D3832]">
                          {pkg.subPrice}
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-[#3D3832]">
                      {pkg.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#E7E1D6] pt-3.5 text-xs text-[#3D3832]">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5C46]"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectInquiry({
                            projectType: pkg.projectType,
                            serviceName: pkg.title,
                            rate: pkg.price,
                          })
                        }
                        className={`inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-all duration-150 active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                          pkg.signature
                            ? 'bg-[#11100E] text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] hover:bg-[#332E28]'
                            : 'border border-[#DDD5C7] bg-[#F7F4EE] text-[#11100E] hover:border-[#C8B08A] hover:bg-white'
                        }`}
                      >
                        <span>{pkg.ctaLabel}</span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            pkg.signature ? 'text-[#C8B08A]' : 'text-[#8C6A36]'
                          }`}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </ObsidianServiceCard>
              );
            })}
          </div>

          <TransparentTermsBar />
        </motion.div>
      </div>
    </section>
  );
}
