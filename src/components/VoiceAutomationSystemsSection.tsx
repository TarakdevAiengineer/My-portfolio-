import { ArrowRight, AudioWaveform, Check } from 'lucide-react';
import { motion } from 'motion/react';
import type { ServiceInquiryPreset } from './ContactSection';
import { ObsidianServiceCard } from './flagship-previews/SurfaceCard';

interface VoiceAutomationSystem {
  id: string;
  category: string;
  badge?: string;
  badgeTone?: 'cyan' | 'emerald' | 'violet';
  title: string;
  price: string;
  billingLabel: string;
  description: string;
  features: [string, string, string];
  featured?: boolean;
}

const VOICE_AUTOMATION_SYSTEMS: VoiceAutomationSystem[] = [
  {
    id: 'automated-receptionist',
    category: 'RECEPTION & BOOKING',
    title: '24/7 Automated Receptionist & Front Desk',
    price: '₹35,000',
    billingLabel: 'One-Time Setup',
    description:
      'Answers every inbound & after-hours call instantly, resolves FAQs, and routes urgent calls with zero hold time.',
    features: [
      'Custom business knowledge base',
      'Live calendar booking & routing',
      'Instant call summaries & logs',
    ],
  },
  {
    id: 'restaurant-host-orders',
    category: 'HOSPITALITY',
    title: 'Restaurant Host & Phone Order System',
    price: '₹40,000',
    billingLabel: 'One-Time Setup',
    description:
      'Takes peak-hour pickup/delivery phone orders with menu customizations and confirms table bookings automatically.',
    features: [
      'Full menu & add-on order logic',
      'Automated table reservations',
      'POS / order webhook integration',
    ],
  },
  {
    id: 'clinic-healthcare-booking',
    category: 'HEALTHCARE',
    title: 'Clinic & Healthcare Booking System',
    price: '₹45,000',
    billingLabel: 'One-Time Setup',
    description:
      'Automates patient intake, multi-doctor slot scheduling, and appointment reminders for clinics, dental & wellness centers.',
    features: [
      'Multi-doctor calendar sync',
      'Patient intake & triage flow',
      'Automated reminder & reschedule calls',
    ],
  },
  {
    id: 'real-estate-lead-qualifier',
    category: 'REAL ESTATE',
    badge: 'HIGH ROI',
    badgeTone: 'emerald',
    title: 'Real Estate Lead Qualifier & Closer',
    price: '₹65,000',
    billingLabel: 'One-Time Setup',
    description:
      'Calls new property inquiries within seconds, qualifies budget, location & timeline, and books confirmed site visits.',
    features: [
      'Instant lead-to-call trigger',
      'Budget & preference screening',
      'Direct CRM sync & site-visit booking',
    ],
  },
  {
    id: 'ecommerce-shopping-assistant',
    category: 'E-COMMERCE',
    badge: 'MOST POPULAR',
    badgeTone: 'cyan',
    title: 'E-Commerce Shopping & Order Assistant',
    price: '₹75,000',
    billingLabel: 'One-Time Setup',
    description:
      'Multi-tool voice system that recommends products, checks live order status, handles returns & recovers abandoned carts.',
    features: [
      'Live catalog & order API calls',
      '24/7 tracking & return flows',
      'Cart recovery & upsell triggers',
    ],
    featured: true,
  },
  {
    id: 'outbound-sales-demo-setter',
    category: 'OUTBOUND SALES',
    title: 'Outbound Sales & B2B Demo Setter',
    price: '₹85,000',
    billingLabel: 'One-Time Setup',
    description:
      'Runs automated outbound discovery calls, handles objections naturally, manages voicemails & books qualified demos.',
    features: [
      'Outbound dialer & voicemail drops',
      'Objection-handling call engine',
      'CRM updates & demo scheduling',
    ],
  },
  {
    id: 'legal-finance-intake',
    category: 'HIGH-TICKET SERVICES',
    title: 'Legal, Finance & Insurance Intake System',
    price: '₹90,000',
    billingLabel: 'One-Time Setup',
    description:
      'Screens prospective clients for law firms, insurance advisors, mortgage & CA practices before routing to senior partners.',
    features: [
      'Structured case/quote intake',
      'Priority transfer for high-value leads',
      'Encrypted call logs & follow-ups',
    ],
  },
  {
    id: 'enterprise-multi-system-suite',
    category: 'ENTERPRISE',
    badge: 'FLAGSHIP',
    badgeTone: 'violet',
    title: 'Enterprise Multi-System & Ops Suite',
    price: '₹1,50,000+',
    billingLabel: 'Custom Architecture',
    description:
      'Full custom orchestration combining voice automation, live vision, internal IT/HR tools, and dedicated web/mobile dashboards.',
    features: [
      'Multi-workflow & custom APIs',
      'Cloudflare Workers security & Auth',
      'Dedicated analytics & SLA design',
    ],
    featured: true,
  },
];

interface VoiceAutomationSystemsSectionProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

export function VoiceAutomationSystemsSection({
  onSelectInquiry,
}: VoiceAutomationSystemsSectionProps) {
  return (
    <section
      id="voice-automation"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.06 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section Header */}
          <div className="mb-10 max-w-3xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8C6A36] uppercase sm:text-xs">
              24/7 VOICE AUTOMATION &bull; INBOUND &amp; OUTBOUND SYSTEMS
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#11100E] leading-[1.1] sm:text-4xl lg:text-5xl">
              Custom 24/7 Voice &amp; Sales Automation Systems
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
              Real-time conversational voice systems (ElevenLabs &amp; neural
              voice engines) engineered with live CRM, calendar, and order-API
              integrations &mdash; replacing ₹2,00,000+/year in missed calls and
              manual follow-ups.
            </p>
          </div>

          {/* 8 Pure White Editorial Voice System Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {VOICE_AUTOMATION_SYSTEMS.map((system) => (
              <ObsidianServiceCard
                key={system.id}
                accent={system.badgeTone === 'violet' ? 'blue' : 'cyan'}
                featured={system.featured}
                className="flex h-full flex-col justify-between p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]">
                        <AudioWaveform
                          className="h-5 w-5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold tracking-[0.13em] text-[#3D3832] uppercase">
                          {system.category}
                        </span>
                        {system.badge && (
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase ${
                              system.badgeTone === 'emerald'
                                ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]'
                                : 'border-[#C8B08A]/50 bg-[#FAF8F3] text-[#8C6A36]'
                            }`}
                          >
                            {system.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pricing Pill */}
                    <div className="shrink-0 rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1.5 text-right tabular-nums">
                      <div className="font-mono text-sm font-bold text-[#11100E] sm:text-base">
                        {system.price}
                      </div>
                      <div className="font-mono text-[9px] tracking-[0.06em] text-[#3D3832] uppercase">
                        {system.billingLabel}
                      </div>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#11100E] sm:text-xl">
                    {system.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D3832]">
                    {system.description}
                  </p>

                  {/* 3 Checkmarks */}
                  <ul className="mt-4 space-y-2 border-t border-[#E7E1D6] pt-4">
                    {system.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs text-[#3D3832] sm:text-[13px]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F5C46]"
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <div className="mt-6 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectInquiry({
                        projectType: 'Custom AI Agent & Automation',
                        serviceName: system.title,
                        rate: `${system.price} (${system.billingLabel})`,
                      })
                    }
                    className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                      system.featured
                        ? 'bg-[#11100E] text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] hover:bg-[#332E28]'
                        : 'border border-[#DDD5C7] bg-[#F7F4EE] text-[#11100E] hover:border-[#C8B08A] hover:bg-white'
                    }`}
                  >
                    <span>Deploy System</span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 shrink-0 ${
                        system.featured ? 'text-[#C8B08A]' : 'text-[#8C6A36]'
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </ObsidianServiceCard>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
