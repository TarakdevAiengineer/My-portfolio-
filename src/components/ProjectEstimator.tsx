import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sliders,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatCurrencyRange } from '../context/CurrencyContext';
import { CONTACT_INFO } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

type DeliverySpeedId = 'standard' | 'priority';

type ProjectTierId =
  | 'one-page-website'
  | 'business-website'
  | 'custom-interactive-3d'
  | 'web-app-saas';

interface ProjectTier {
  id: ProjectTierId;
  label: string;
  badge?: string;
  badgeTone?: 'cyan' | 'violet' | 'pink';
  subtitle: string;
  inrMin: number;
  inrMax: number;
  plusSuffix?: boolean;
  standardDelivery: string;
  expressDelivery: string;
}

type AddonId =
  | 'whatsapp-web-support-agent'
  | 'rag-knowledge-qa-agent'
  | 'seo-competitor-intel-agent'
  | 'hr-recruitment-onboarding-agent'
  | 'sales-closer-lead-agent'
  | 'voice-receptionist-calling-agent'
  | 'backoffice-accounts-billing-agent'
  | 'autonomous-ecommerce-agent'
  | 'custom-multi-agent-command-center';

interface ProjectAddon {
  id: AddonId;
  label: string;
  inrMin: number;
  inrMax: number;
  plusSuffix?: boolean;
}

const PROJECT_TIERS: ProjectTier[] = [
  {
    id: 'one-page-website',
    label: 'One-Page Website (2 Revisions)',
    badge: 'From ₹10,000',
    badgeTone: 'cyan',
    subtitle:
      'High-converting single-page brand or launch website, responsive mobile-first UI, technical SEO, Cloudflare SSL, and WhatsApp & email lead routing',
    inrMin: 10000,
    inrMax: 15000,
    standardDelivery: '3–5 Days',
    expressDelivery: '2–3 Days',
  },
  {
    id: 'business-website',
    label: 'Business Website (5 to 8 Pages)',
    subtitle:
      'Multi-page company website or brand showcase with structured service pages, custom UI design, technical SEO + Schema.org, and fast Cloudflare Edge hosting',
    inrMin: 25000,
    inrMax: 45000,
    standardDelivery: '7–12 Days',
    expressDelivery: '4–7 Days',
  },
  {
    id: 'custom-interactive-3d',
    label: 'Custom Interactive / 3D Site (Booking, Dashboards, 3D)',
    badge: 'Most Popular',
    badgeTone: 'violet',
    subtitle:
      'Interactive booking systems, custom client dashboards, or real-time 3D WebGL showcases like CRUNCHX 3D with bespoke motion choreography',
    inrMin: 50000,
    inrMax: 100000,
    standardDelivery: '2–3 Weeks',
    expressDelivery: '8–12 Days',
  },
  {
    id: 'web-app-saas',
    label: 'Web App / SaaS Starter / Custom Platform',
    badge: 'Full-Stack',
    badgeTone: 'pink',
    subtitle:
      'Production platforms like Tarak Verse Voice Studio & Dark Stark SMM with Cloudflare Workers backend, Firebase Auth/DB, credit billing & automated UPI checkout',
    inrMin: 100000,
    inrMax: 150000,
    plusSuffix: true,
    standardDelivery: '3–6 Weeks',
    expressDelivery: '2–4 Weeks',
  },
];

const OPTIONAL_ADDONS: ProjectAddon[] = [
  {
    id: 'whatsapp-web-support-agent',
    label: '24/7 WhatsApp & Web Support Agent',
    inrMin: 25000,
    inrMax: 85000,
  },
  {
    id: 'rag-knowledge-qa-agent',
    label: 'RAG Knowledge Base & Document Q&A Agent',
    inrMin: 45000,
    inrMax: 150000,
  },
  {
    id: 'seo-competitor-intel-agent',
    label: 'SEO, Market Research & Competitor Intel Agent',
    inrMin: 60000,
    inrMax: 180000,
  },
  {
    id: 'hr-recruitment-onboarding-agent',
    label: 'HR, Recruitment & Onboarding Agent',
    inrMin: 75000,
    inrMax: 200000,
  },
  {
    id: 'sales-closer-lead-agent',
    label: 'Sales Closer & Lead Qualification Agent',
    inrMin: 85000,
    inrMax: 180000,
  },
  {
    id: 'voice-receptionist-calling-agent',
    label: 'AI Voice Receptionist & Calling Agent',
    inrMin: 90000,
    inrMax: 250000,
  },
  {
    id: 'backoffice-accounts-billing-agent',
    label: 'Back-Office, Accounts & Billing Automation Agent',
    inrMin: 100000,
    inrMax: 350000,
  },
  {
    id: 'autonomous-ecommerce-agent',
    label: 'Autonomous E-Commerce & Transactional Agent',
    inrMin: 150000,
    inrMax: 400000,
  },
  {
    id: 'custom-multi-agent-command-center',
    label: 'Custom Multi-Agent Command Center',
    inrMin: 500000,
    inrMax: 1500000,
    plusSuffix: true,
  },
];

const DELIVERY_SPEEDS: {
  id: DeliverySpeedId;
  label: string;
  multiplier: number;
  tag: string;
  detail: string;
}[] = [
  {
    id: 'standard',
    label: 'Standard Timeline',
    multiplier: 1,
    tag: 'Included',
    detail: 'Balanced milestone delivery with full QA & launch verification',
  },
  {
    id: 'priority',
    label: 'Priority Express',
    multiplier: 1.25,
    tag: '+25% Rush',
    detail: 'Dedicated priority sprint with shortened commercial turnaround',
  },
];

function roundInr(amount: number): number {
  return Math.round(amount / 1000) * 1000;
}

export function ProjectEstimator() {
  const [selectedTierId, setSelectedTierId] =
    useState<ProjectTierId>('business-website');
  const [selectedAddonIds, setSelectedAddonIds] = useState<AddonId[]>([]);
  const [deliverySpeedId, setDeliverySpeedId] =
    useState<DeliverySpeedId>('standard');
  const [showCopiedToast, setShowCopiedToast] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const selectedTier =
    PROJECT_TIERS.find((t) => t.id === selectedTierId) ?? PROJECT_TIERS[0];
  const selectedSpeed =
    DELIVERY_SPEEDS.find((s) => s.id === deliverySpeedId) ?? DELIVERY_SPEEDS[0];

  const toggleAddon = (addonId: AddonId) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId],
    );
  };

  const activeAddons = useMemo(
    () =>
      OPTIONAL_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id)),
    [selectedAddonIds],
  );

  const {
    totalMin,
    totalMax,
    depositMin,
    depositMax,
    hasPlusSuffix,
    targetDeliveryText,
  } = useMemo(() => {
    const addonsMin = activeAddons.reduce((sum, a) => sum + a.inrMin, 0);
    const addonsMax = activeAddons.reduce((sum, a) => sum + a.inrMax, 0);

    const rawMin = (selectedTier.inrMin + addonsMin) * selectedSpeed.multiplier;
    const rawMax = (selectedTier.inrMax + addonsMax) * selectedSpeed.multiplier;

    const computedMin =
      selectedSpeed.id === 'priority' ? roundInr(rawMin) : Math.round(rawMin);
    const computedMax =
      selectedSpeed.id === 'priority' ? roundInr(rawMax) : Math.round(rawMax);

    const computedDepositMin = roundInr(computedMin * 0.5);
    const computedDepositMax = roundInr(computedMax * 0.5);

    const plus =
      Boolean(selectedTier.plusSuffix) ||
      activeAddons.some((addon) => Boolean(addon.plusSuffix));

    return {
      totalMin: computedMin,
      totalMax: computedMax,
      depositMin: computedDepositMin,
      depositMax: computedDepositMax,
      hasPlusSuffix: plus,
      targetDeliveryText:
        selectedSpeed.id === 'priority'
          ? `${selectedTier.expressDelivery} (Express)`
          : selectedTier.standardDelivery,
    };
  }, [selectedTier, activeAddons, selectedSpeed]);

  const isEnterpriseTier = selectedTier.id === 'web-app-saas';
  const formattedTotalRange = formatCurrencyRange(
    totalMin,
    totalMax,
    'INR',
    hasPlusSuffix,
  );
  const formattedDepositRange = formatCurrencyRange(
    depositMin,
    depositMax,
    'INR',
    hasPlusSuffix,
  );

  const selectedFeaturesSummary = useMemo(() => {
    if (activeAddons.length === 0) return 'Core Build Scope Only';
    return activeAddons.map((a) => a.label).join(', ');
  }, [activeAddons]);

  const briefText = useMemo(() => {
    return [
      'Hi TARAK.DEV, here is my project brief:',
      `• Core Package: ${selectedTier.label}`,
      `• Optional AI Agent Add-Ons: ${selectedFeaturesSummary}`,
      `• Delivery Speed: ${selectedSpeed.label} (${targetDeliveryText})`,
      `• Estimated Investment (INR): ${formattedTotalRange}`,
      `• 50% Deposit to Start (INR): ${formattedDepositRange}`,
      '• Terms: 50% upfront, 50% on delivery (Domain & hosting setup ₹2,000; optional monthly maintenance ₹1,500–₹5,000).',
    ].join('\n');
  }, [
    selectedTier.label,
    selectedFeaturesSummary,
    selectedSpeed.label,
    targetDeliveryText,
    formattedTotalRange,
    formattedDepositRange,
  ]);

  const whatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    briefText,
  )}`;

  const handleCopyBrief = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(briefText);
      } else {
        const temp = document.createElement('textarea');
        temp.value = briefText;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setShowCopiedToast(true);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setShowCopiedToast(false);
      }, 2400);
    } catch {
      setShowCopiedToast(false);
    }
  };

  return (
    <section
      id="estimator"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Clean Header */}
          <div className="mb-6 max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
              TRANSPARENT BUILD CONFIGURATOR
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] leading-[1.1] text-[#11100E] sm:text-4xl lg:text-5xl">
              Instant Project{' '}
              <em className="italic text-[#8C6A36]">Estimator</em>
            </h2>
            <p className="mt-3 text-sm font-medium leading-[1.6] text-[#3D3832] sm:text-[15px]">
              Configure your website, interactive 3D showcase, or full-stack
              SaaS platform (starting from ₹10,000) to calculate a transparent
              INR ballpark estimate in seconds.
            </p>
          </div>

          {/* 3-Step Indicator Bar */}
          <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E1D6] bg-white p-2 shadow-[0_6px_18px_rgba(31,28,24,0.04)] sm:flex sm:items-center sm:gap-3 sm:rounded-full sm:px-5 sm:py-2.5">
            <div className="flex min-w-0 items-center justify-center gap-1.5 rounded-xl bg-[#FAF8F3] px-2 py-1.5 text-center text-[11px] font-semibold text-[#11100E] sm:justify-start sm:bg-transparent sm:p-0 sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F5C46]" />
              <span className="truncate sm:hidden">1. Core Build</span>
              <span className="hidden sm:inline">1. Select Core Build</span>
            </div>

            <span aria-hidden="true" className="hidden shrink-0 text-[#C8B08A] sm:inline">
              &middot;
            </span>

            <div className="flex min-w-0 items-center justify-center rounded-xl bg-[#FAF8F3]/60 px-2 py-1.5 text-center text-[11px] font-medium text-[#3D3832] sm:justify-start sm:bg-transparent sm:p-0 sm:text-xs">
              <span className="truncate sm:hidden">2. AI Agents</span>
              <span className="hidden sm:inline">2. Optional AI Agent Add-Ons</span>
            </div>

            <span aria-hidden="true" className="hidden shrink-0 text-[#C8B08A] sm:inline">
              &middot;
            </span>

            <div className="flex min-w-0 items-center justify-center rounded-xl bg-[#FAF8F3]/60 px-2 py-1.5 text-center text-[11px] font-medium text-[#3D3832] sm:justify-start sm:bg-transparent sm:p-0 sm:text-xs">
              <span className="truncate sm:hidden">3. Speed</span>
              <span className="hidden sm:inline">3. Delivery &amp; Brief</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left 7 Columns: Core Build Tiers, Optional Add-Ons & Delivery Speed */}
            <SpotlightCard
              accent="cyan"
              className="min-w-0 rounded-3xl p-5 sm:p-7 lg:col-span-7"
            >
              {/* STEP 1: Select Core Build */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase sm:text-xs">
                    <Layers className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span>Step 1 &middot; Select Core Build</span>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#3D3832]">
                    4 Tiers &middot; From ₹10,000
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3">
                  {PROJECT_TIERS.map((tier) => {
                    const isSelected = tier.id === selectedTier.id;
                    const tierRange = formatCurrencyRange(
                      tier.inrMin,
                      tier.inrMax,
                      'INR',
                      Boolean(tier.plusSuffix),
                    );

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        aria-pressed={isSelected}
                        className={`flex min-h-[48px] w-full min-w-0 flex-col items-start justify-between rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                          isSelected
                            ? 'border-[#1F1C18] bg-[#FFFDF9] shadow-[0_8px_22px_rgba(31,28,24,0.08)] ring-1 ring-[#11100E]/10'
                            : 'border-[#E7E1D6] bg-[#FAF8F3] hover:border-[#C8B08A] hover:bg-white'
                        }`}
                      >
                        <div className="flex w-full items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            {tier.badge && (
                              <span
                                className={`mb-1.5 inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] uppercase ${
                                  tier.badgeTone === 'violet'
                                    ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]'
                                    : 'border-[#C8B08A]/50 bg-white text-[#8C6A36]'
                                }`}
                              >
                                {tier.badge}
                              </span>
                            )}
                            <div className="font-display text-base font-semibold leading-snug text-[#11100E] sm:text-lg">
                              {tier.label}
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#3D3832]">
                              {tier.subtitle}
                            </p>
                          </div>

                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? 'border-[#1F1C18] bg-[#11100E] text-white'
                                : 'border-[#DDD5C7] bg-white'
                            }`}
                          >
                            {isSelected && (
                              <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                            )}
                          </span>
                        </div>

                        <div className="mt-3.5 flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#E7E1D6] pt-3 tabular-nums">
                          <span className="font-mono text-base font-bold text-[#11100E] sm:text-lg">
                            {tierRange}
                          </span>
                          <span className="font-mono text-xs font-medium text-[#3D3832]">
                            {deliverySpeedId === 'priority'
                              ? `${tier.expressDelivery} (Express)`
                              : tier.standardDelivery}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2: Optional AI Agent Add-Ons */}
              <div className="mt-8 border-t border-[#E7E1D6] pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase sm:text-xs">
                    <Sliders className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <span>STEP 2 &bull; OPTIONAL AI AGENT ADD-ONS</span>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#3D3832] tabular-nums">
                    {activeAddons.length} selected
                  </span>
                </div>

                <div className="mt-3.5 space-y-2.5">
                  {OPTIONAL_ADDONS.map((addon) => {
                    const enabled = selectedAddonIds.includes(addon.id);
                    const priceRange = formatCurrencyRange(
                      addon.inrMin,
                      addon.inrMax,
                      'INR',
                      Boolean(addon.plusSuffix),
                    );

                    return (
                      <button
                        key={addon.id}
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                          enabled
                            ? 'border-[#1F1C18] bg-[#FFFDF9] shadow-[0_6px_16px_rgba(31,28,24,0.06)]'
                            : 'border-[#E7E1D6] bg-[#FAF8F3] hover:border-[#C8B08A] hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold leading-snug text-[#11100E] sm:text-[15px]">
                            {addon.label}
                          </div>
                          <div className="mt-1 font-mono text-xs font-semibold text-[#1F5C46] tabular-nums">
                            +{priceRange}
                          </div>
                        </div>

                        {/* Smooth Toggle Switch */}
                        <span
                          aria-hidden="true"
                          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-all duration-200 ${
                            enabled
                              ? 'border-[#1F1C18] bg-[#11100E]'
                              : 'border-[#DDD5C7] bg-[#EFECE4]'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 rounded-full shadow-sm transition-transform duration-200 ${
                              enabled
                                ? 'translate-x-[22px] bg-white'
                                : 'translate-x-[3px] bg-[#6B655D]'
                            }`}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 3: Delivery Speed */}
              <div className="mt-8 border-t border-[#E7E1D6] pt-6">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase sm:text-xs">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Step 3 &middot; Delivery Speed</span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {DELIVERY_SPEEDS.map((speed) => {
                    const isSelected = speed.id === selectedSpeed.id;
                    const etaPreview =
                      speed.id === 'priority'
                        ? selectedTier.expressDelivery
                        : selectedTier.standardDelivery;

                    return (
                      <button
                        key={speed.id}
                        type="button"
                        onClick={() => setDeliverySpeedId(speed.id)}
                        aria-pressed={isSelected}
                        className={`flex min-h-[48px] min-w-0 flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E] ${
                          isSelected
                            ? 'border-[#1F1C18] bg-[#FFFDF9] shadow-[0_8px_20px_rgba(31,28,24,0.07)]'
                            : 'border-[#E7E1D6] bg-[#FAF8F3] hover:border-[#C8B08A] hover:bg-white'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-[#11100E]">
                            {speed.id === 'priority' && (
                              <Zap
                                className="h-3.5 w-3.5 text-[#8C6A36]"
                                aria-hidden="true"
                              />
                            )}
                            <span>{speed.label}</span>
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap ${
                              speed.id === 'priority'
                                ? 'border-[#C8B08A]/55 bg-[#FAF8F3] text-[#8C6A36]'
                                : 'border-[#E7E1D6] bg-white text-[#3D3832]'
                            }`}
                          >
                            {speed.tag}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#3D3832]">
                          {speed.detail}
                        </p>
                        <span className="mt-2 font-mono text-xs font-semibold text-[#1F5C46] tabular-nums">
                          Est. Timeline: {etaPreview}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>

            {/* Right 5 Columns: Reactive Live Estimate Summary */}
            <SpotlightCard
              accent="blue"
              className="min-w-0 rounded-3xl p-5 sm:p-7 lg:col-span-5 lg:sticky lg:top-24"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase sm:text-xs">
                  Live Estimate Summary
                </span>

                {isEnterpriseTier && (
                  <span className="inline-flex items-center rounded-full border border-[#C8B08A]/55 bg-[#FAF8F3] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#8C6A36] uppercase">
                    Custom Architecture Scope
                  </span>
                )}
              </div>

              {/* Dynamic Ballpark Investment Box */}
              <div className="mt-5 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] p-5">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#8C6A36] uppercase">
                  Estimated Investment (INR)
                </div>
                <div className="mt-2 font-mono text-2xl font-medium tracking-tight text-[#11100E] tabular-nums sm:text-3xl sm:leading-tight">
                  {formattedTotalRange}
                </div>
                <div className="mt-3 border-t border-[#E7E1D6] pt-3 text-xs font-medium leading-relaxed text-[#3D3832] tabular-nums sm:text-sm">
                  50% upfront{' '}
                  <span className="whitespace-nowrap font-mono font-bold text-[#1F5C46]">
                    ({formattedDepositRange})
                  </span>{' '}
                  &middot; 50% on delivery.
                </div>
                <p className="mt-3 border-t border-[#E7E1D6] pt-3 text-xs leading-relaxed text-[#3D3832]">
                  Domain &amp; hosting setup: ₹2,000 &middot; Optional monthly
                  maintenance &amp; edits: ₹1,500–₹5,000/mo. Third-party domain
                  renewals, cloud/API usage, and payment gateway fees stay
                  directly under client accounts.
                </p>
              </div>

              {/* Ownership & Scope Protection Box */}
              <div className="mt-4 rounded-2xl border border-[#1F5C46]/20 bg-[#1F5C46]/[0.05] p-4">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C46]"
                    aria-hidden="true"
                  />
                  <p className="text-xs leading-relaxed text-[#3D3832] sm:text-sm">
                    <span className="font-semibold text-[#11100E]">
                      100% Source-Code Ownership &amp; Production Launch
                      Included
                    </span>{' '}
                    &mdash; Final fixed milestone quote is locked after a free 15-min
                    architecture call.
                  </p>
                </div>
              </div>

              {/* Reactive Summary Breakdown */}
              <div className="mt-5 space-y-2.5 border-t border-[#E7E1D6] pt-5 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="shrink-0 text-[#3D3832]">Project Type</span>
                  <span className="text-right font-semibold text-[#11100E]">
                    {selectedTier.label}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="shrink-0 text-[#3D3832]">
                    AI Agent Add-Ons
                  </span>
                  <span className="text-right font-medium text-[#3D3832]">
                    {selectedFeaturesSummary}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="shrink-0 text-[#3D3832]">
                    Target Delivery
                  </span>
                  <span className="text-right font-mono font-semibold text-[#1F5C46] tabular-nums">
                    {targetDeliveryText}
                  </span>
                </div>
              </div>

              {/* Conversion Actions + Toast */}
              <div className="relative mt-6 flex flex-col gap-3 border-t border-[#E7E1D6] pt-5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,28,24,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C8B08A]" aria-hidden="true" />
                  <span>Send Brief on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-6 py-3 text-sm font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                >
                  {showCopiedToast ? (
                    <>
                      <Check
                        className="h-4 w-4 text-[#1F5C46]"
                        aria-hidden="true"
                      />
                      <span className="text-[#1F5C46]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-4 w-4 text-[#8C6A36]"
                        aria-hidden="true"
                      />
                      <span>Copy Project Brief</span>
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {showCopiedToast && (
                    <motion.div
                      role="status"
                      aria-live="polite"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-3 py-2 text-xs font-semibold text-[#1F5C46]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#1F5C46]" aria-hidden="true" />
                      <span>Copied! Project brief ready to paste.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <p className="pt-1 text-center text-xs leading-relaxed text-[#3D3832]">
                  Need a custom multi-tenant SaaS or mobile architecture?{' '}
                  <a
                    href="#contact"
                    className="font-semibold text-[#11100E] underline decoration-[#C8B08A] underline-offset-4 transition-colors hover:text-[#8C6A36]"
                  >
                    Start a direct scope inquiry below.
                  </a>
                </p>
              </div>
            </SpotlightCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
