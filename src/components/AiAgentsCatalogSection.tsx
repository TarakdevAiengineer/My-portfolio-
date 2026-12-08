import {
  ArrowUpRight,
  BookOpen,
  Bot,
  FileSpreadsheet,
  Headphones,
  MessageSquare,
  Search,
  ShoppingCart,
  Target,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ServiceInquiryPreset } from './ContactSection';
import { ObsidianServiceCard } from './flagship-previews/SurfaceCard';

interface BuiltAiAgent {
  id: string;
  title: string;
  priceRange: string;
  description: string;
  icon:
    | 'whatsapp'
    | 'rag'
    | 'seo'
    | 'hr'
    | 'sales'
    | 'voice'
    | 'billing'
    | 'ecommerce';
}

const AGENT_ICONS = {
  whatsapp: MessageSquare,
  rag: BookOpen,
  seo: Search,
  hr: Users,
  sales: Target,
  voice: Headphones,
  billing: FileSpreadsheet,
  ecommerce: ShoppingCart,
};

const AI_AGENTS_WE_BUILD: BuiltAiAgent[] = [
  {
    id: 'whatsapp-web-support-agent',
    title: '24/7 WhatsApp & Web Support Agent',
    priceRange: '₹25,000 – ₹85,000',
    description:
      'Instant customer support rep that answers FAQs around the clock, shares catalogs and prices, and seamlessly hands off complex cases to your team.',
    icon: 'whatsapp',
  },
  {
    id: 'rag-knowledge-qa-agent',
    title: 'RAG Knowledge Base & Document Q&A Agent',
    priceRange: '₹45,000 – ₹1,50,000',
    description:
      'Private AI trained strictly on your company PDFs, price sheets, policies, and SOPs to give staff and clients accurate, cited answers in seconds.',
    icon: 'rag',
  },
  {
    id: 'seo-competitor-intel-agent',
    title: 'SEO, Market Research & Competitor Intel Agent',
    priceRange: '₹60,000 – ₹1,80,000',
    description:
      'Tracks competitors continuously, audits website SEO gaps, monitors pricing shifts, and generates structured executive reports.',
    icon: 'seo',
  },
  {
    id: 'hr-recruitment-onboarding-agent',
    title: 'HR, Recruitment & Onboarding Agent',
    priceRange: '₹75,000 – ₹2,00,000',
    description:
      'Screens incoming resumes, shortlists top candidates, schedules interviews automatically, and answers routine employee onboarding questions.',
    icon: 'hr',
  },
  {
    id: 'sales-closer-lead-agent',
    title: 'Sales Closer & Lead Qualification Agent',
    priceRange: '₹85,000 – ₹1,80,000',
    description:
      'Captures inbound leads, qualifies customer budgets and timelines, runs automated follow-ups, and books qualified appointments straight onto your calendar.',
    icon: 'sales',
  },
  {
    id: 'voice-receptionist-calling-agent',
    title: 'AI Voice Receptionist & Calling Agent',
    priceRange: '₹90,000 – ₹2,50,000',
    description:
      'Natural-sounding conversational voice agent that handles inbound business inquiries, appointment reminders, and customer onboarding calls.',
    icon: 'voice',
  },
  {
    id: 'backoffice-accounts-billing-agent',
    title: 'Back-Office, Accounts & Billing Automation Agent',
    priceRange: '₹1,00,000 – ₹3,50,000',
    description:
      'Automates invoice verification, vendor bill reconciliation, spreadsheet updates, gatepass/document checks, and real-time CRM syncing.',
    icon: 'billing',
  },
  {
    id: 'autonomous-ecommerce-agent',
    title: 'Autonomous E-Commerce & Transactional Agent',
    priceRange: '₹1,50,000 – ₹4,00,000',
    description:
      'Handles live order status lookups, generates UPI/payment links, processes return/refund flows, and triggers low-inventory alerts automatically.',
    icon: 'ecommerce',
  },
];

interface AiAgentsCatalogSectionProps {
  onSelectInquiry: (preset: ServiceInquiryPreset) => void;
}

export function AiAgentsCatalogSection({
  onSelectInquiry,
}: AiAgentsCatalogSectionProps) {
  return (
    <section
      id="ai-agents"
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
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#8C6A36] uppercase sm:text-xs">
              <Bot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>AUTONOMOUS BUSINESS AUTOMATION</span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#11100E] leading-[1.1] sm:text-4xl lg:text-5xl">
              AI Agents We Build
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
              Production-ready, revenue-focused autonomous agents engineered for
              support, sales, voice reception, finance, and private operations.
            </p>
          </div>

          {/* 8 Pure White Autonomous Agent Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {AI_AGENTS_WE_BUILD.map((agent) => {
              const Icon = AGENT_ICONS[agent.icon];

              return (
                <ObsidianServiceCard
                  key={agent.id}
                  accent="cyan"
                  className="flex h-full flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>

                      <span className="inline-flex items-center rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-xs font-semibold text-[#11100E] tabular-nums">
                        {agent.priceRange}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#11100E] sm:text-xl">
                      {agent.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#3D3832]">
                      {agent.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E7E1D6] pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectInquiry({
                          projectType: 'Custom AI Agent & Automation',
                          serviceName: agent.title,
                          rate: agent.priceRange,
                        })
                      }
                      className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2 text-xs font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                    >
                      <span>Deploy This Agent</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#8C6A36]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </ObsidianServiceCard>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
