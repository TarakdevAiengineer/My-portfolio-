import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Eye,
  MessageCircle,
} from 'lucide-react';
import {
  SHOWCASE_METRICS,
  TEMPLATE_CATALOG,
  TEMPLATE_TIERS,
  type TemplateItem,
  type TemplateTierId,
} from '../../data/templatesConfig';
import { SpotlightCard } from '../SpotlightCard';
import { AetherCrystal3D } from './AetherCrystal3D';
import { SafePhoto } from './SafePhoto';
import { TemplatePreviewModal } from './TemplatePreviewModal';
import {
  TemplateQuoteModal,
  type QuoteTarget,
} from './TemplateQuoteModal';

type FilterValue = 'all' | TemplateTierId;

export function TemplatesShowcaseSection() {
  const [activeTier, setActiveTier] = useState<FilterValue>('all');
  const [previewTemplate, setPreviewTemplate] = useState<TemplateItem | null>(
    null,
  );
  const [quoteTarget, setQuoteTarget] = useState<QuoteTarget | null>(null);

  const tierCounts = useMemo(() => {
    const counts: Record<string, number> = { all: TEMPLATE_CATALOG.length };
    for (const item of TEMPLATE_CATALOG) {
      counts[item.tier] = (counts[item.tier] ?? 0) + 1;
    }
    return counts;
  }, []);

  const visibleTemplates = useMemo(() => {
    if (activeTier === 'all') return TEMPLATE_CATALOG;
    return TEMPLATE_CATALOG.filter((item) => item.tier === activeTier);
  }, [activeTier]);

  const handleOpenTemplateQuote = (template: TemplateItem) => {
    const tierMeta = TEMPLATE_TIERS.find((t) => t.id === template.tier);
    setQuoteTarget({
      templateTitle: template.title,
      tierLabel: tierMeta ? tierMeta.label : template.tier,
      priceLabel: template.priceLabel,
    });
  };

  return (
    <section
      id="templates"
      aria-labelledby="templates-heading"
      className="relative scroll-mt-24 overflow-hidden border-t border-[#E7E1D6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#8C6A36] uppercase sm:text-xs">
            Signature Websites
          </p>
          <h2
            id="templates-heading"
            className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#11100E] leading-[1.12] sm:text-4xl lg:text-5xl"
          >
            Choose Your Website Tier &mdash;{' '}
            <span className="italic text-[#8C6A36]">
              Preview Live Before You Build
            </span>
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
            Explore {TEMPLATE_CATALOG.length} interactive flagship websites directly inside this
            portfolio&mdash;real shopping carts with promo codes, live booking slots
            with an Admin panel, interactive Three.js 3D WebGL experiences, and
            executive AI dashboards.
          </p>
        </div>

        {/* 3 Trust Metrics Bar */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {SHOWCASE_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="rounded-2xl border border-[#E7E1D6] bg-white p-4 shadow-[0_10px_30px_rgba(31,28,24,0.04)] sm:p-5"
            >
              <p
                className={`font-display text-2xl font-semibold tabular-nums sm:text-3xl ${
                  metric.accent === 'cyan'
                    ? 'text-[#1F5C46]'
                    : metric.accent === 'pink'
                      ? 'text-[#8C6A36]'
                      : 'text-[#11100E]'
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#3D3832] sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Tier Filter Controls */}
        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-[#11100E] sm:text-2xl">
              Curated Website Collection
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#3D3832]">
              Click any design below to explore the full interactive experience
              on desktop or mobile.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter website designs by tier"
            className="grid w-full grid-cols-4 items-center gap-1 rounded-full border border-[#E7E1D6] bg-[#FFFDF9] p-1 shadow-[0_6px_18px_rgba(31,28,24,0.04)] sm:inline-flex sm:w-auto sm:gap-1.5 sm:p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTier === 'all'}
              onClick={() => setActiveTier('all')}
              className={`min-h-[38px] rounded-full px-2 text-center text-xs font-semibold transition-all cursor-pointer active:scale-[0.97] whitespace-nowrap sm:px-4 sm:text-sm ${
                activeTier === 'all'
                  ? 'bg-[#11100E] text-white shadow-sm'
                  : 'text-[#3D3832] hover:bg-[#F7F4EE] hover:text-[#11100E]'
              }`}
            >
              <span>All</span>
              <span className="ml-1 hidden text-[11px] font-semibold opacity-80 tabular-nums sm:inline">
                ({tierCounts.all ?? 0})
              </span>
            </button>

            {TEMPLATE_TIERS.map((tier) => {
              const active = activeTier === tier.id;
              const mobileShortLabel =
                tier.id === 'dynamic'
                  ? 'Store'
                  : tier.id === 'super'
                    ? 'SaaS'
                    : tier.shortLabel;
              return (
                <button
                  key={tier.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTier(tier.id)}
                  className={`min-h-[38px] rounded-full px-2 text-center text-xs font-semibold transition-all cursor-pointer active:scale-[0.97] whitespace-nowrap sm:px-4 sm:text-sm ${
                    active
                      ? 'bg-[#11100E] text-white shadow-sm'
                      : 'text-[#3D3832] hover:bg-[#F7F4EE] hover:text-[#11100E]'
                  }`}
                >
                  <span className="sm:hidden">{mobileShortLabel}</span>
                  <span className="hidden sm:inline">
                    {tier.shortLabel}{' '}
                    <span className="ml-0.5 text-[11px] font-semibold opacity-80 tabular-nums">
                      ({tierCounts[tier.id] ?? 0})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Website Showcase Cards Grid */}
        <div
          key={activeTier}
          className="template-fade-up mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleTemplates.map((template) => {
            const tierMeta = TEMPLATE_TIERS.find((t) => t.id === template.tier);
            const spotlightAccent =
              template.tier === 'super'
                ? 'pink'
                : template.tier === 'dynamic'
                  ? 'cyan'
                  : 'blue';
            const displayPrice = template.priceLabel;

            return (
              <SpotlightCard
                key={template.id}
                accent={spotlightAccent}
                className="flex flex-col overflow-hidden rounded-3xl p-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
              >
                {/* Visual Preview Surface */}
                {template.isInteractive3D ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E7E1D6] bg-[#141210]">
                    <AetherCrystal3D variant="card" />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141210]/95 via-[#141210]/45 to-transparent"
                    />
                    <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                      <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-[#FFFDF9] drop-shadow-sm">
                        {template.interactiveHighlight}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        aria-label={`Explore interactive website design for ${template.title}`}
                        className="pointer-events-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFFDF9]/95 px-3 py-1 text-[11px] font-semibold text-[#11100E] shadow-sm transition-transform duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="h-3 w-3 shrink-0 text-[#8C6A36]" aria-hidden="true" />
                        <span>Explore Design</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(template)}
                    aria-label={`Explore interactive website design for ${template.title}`}
                    className="group/thumb relative block aspect-[4/3] w-full overflow-hidden border-b border-[#E7E1D6] bg-[#EFECE4] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#11100E]"
                  >
                    <SafePhoto
                      src={template.previewImage ?? ''}
                      alt={`${template.title} — ${template.niche}`}
                      fallbackLabel={template.title}
                      fallbackClassName="bg-[#EFECE4] text-[#11100E]"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/thumb:scale-105"
                    />

                    {/* Bottom Contrast Scrim for White Caption over Photo */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1C18]/85 via-[#1F1C18]/20 to-transparent"
                    />

                    {/* Bottom Interactive Preview Prompt */}
                    <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                      <span className="min-w-0 flex-1 truncate text-[11px] font-medium text-[#FFFDF9] drop-shadow-sm">
                        {template.interactiveHighlight}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFFDF9]/95 px-3 py-1 text-[11px] font-semibold text-[#11100E] shadow-sm transition-transform duration-200 group-hover/thumb:scale-105 whitespace-nowrap">
                        <Eye className="h-3 w-3 shrink-0 text-[#8C6A36]" aria-hidden="true" />
                        <span>Explore Design</span>
                      </span>
                    </div>
                  </button>
                )}

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  {/* Clean Metadata Line */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5 truncate text-xs">
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-[#8C6A36]">
                        {tierMeta?.label ?? template.tier}
                      </span>
                      <span aria-hidden="true" className="text-[#C8B08A]">
                        &middot;
                      </span>
                      <span className="min-w-0 truncate text-[#3D3832]">
                        {template.niche}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-semibold text-[#11100E] tabular-nums">
                      {displayPrice}
                    </span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-[#11100E]">
                    {template.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D3832]">
                    {template.summary}
                  </p>

                  {/* Feature List */}
                  <ul className="mt-4 space-y-1.5 border-t border-[#E7E1D6] pt-3.5 text-xs text-[#3D3832] sm:text-[13px]">
                    {template.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F5C46]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Actions */}
                  <div className="mt-5 flex flex-col gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(template)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#11100E] px-4 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] transition-all hover:bg-[#332E28] active:scale-[0.97] cursor-pointer whitespace-nowrap sm:text-[13px]"
                    >
                      <span>Explore This Website</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenTemplateQuote(template)}
                      aria-label={`Get ${template.title} customized for your brand`}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 text-xs font-semibold text-[#11100E] transition-all hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] cursor-pointer whitespace-nowrap sm:text-[13px]"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5 shrink-0 text-[#1F5C46]"
                        aria-hidden="true"
                      />
                      <span>Want This Website?</span>
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Interactive Website Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onRequestQuote={(tpl) => {
          setPreviewTemplate(null);
          handleOpenTemplateQuote(tpl);
        }}
      />

      {/* WhatsApp & Email Website Quote Modal */}
      <TemplateQuoteModal
        target={quoteTarget}
        onClose={() => setQuoteTarget(null)}
      />
    </section>
  );
}
