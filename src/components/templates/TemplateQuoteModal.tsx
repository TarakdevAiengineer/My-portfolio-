import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../../data/portfolioData';
import { buildSmartEmailLink } from '../../utils/email';

export interface QuoteTarget {
  templateTitle: string;
  tierLabel: string;
  priceLabel?: string;
}

interface TemplateQuoteModalProps {
  target: QuoteTarget | null;
  onClose: () => void;
}

const TIMELINES = [
  'Urgent (3–5 Days)',
  'Standard (1–2 Weeks)',
  'Flexible (This Month)',
] as const;

export function TemplateQuoteModal({
  target,
  onClose,
}: TemplateQuoteModalProps) {
  const [clientName, setClientName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [timeline, setTimeline] = useState<string>(TIMELINES[1]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const buildMessage = () => {
    const lines = [
      `Hi Tarak! I'd like to request a quote from your Signature Websites showcase:`,
      ``,
      `• Selected Design: ${target.templateTitle}`,
      `• Package Tier: ${target.tierLabel}${target.priceLabel ? ` (${target.priceLabel} INR)` : ' (INR)'}`,
      clientName.trim() ? `• My Name: ${clientName.trim()}` : null,
      businessName.trim() ? `• Business / Brand: ${businessName.trim()}` : null,
      `• Preferred Timeline: ${timeline}`,
      notes.trim() ? `• Custom Requirements: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildMessage(),
  )}`;

  const emailLink = buildSmartEmailLink(
    `Website Quote Request — ${target.templateTitle} (${target.tierLabel})`,
    buildMessage(),
  );

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Request quote for ${target.templateTitle}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#11100E]/45 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-[#E7E1D6] bg-[#FFFDF9] p-5 pb-8 text-[#11100E] shadow-[0_24px_64px_rgba(31,28,24,0.16)] sm:p-7 sm:pb-8"
      >
        {/* Top champagne hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C8B08A]/70 to-transparent"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#8C6A36]">
              <span>Instant WhatsApp Quote</span>
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#11100E] sm:text-[1.65rem]">
              Build This Website for Your Brand
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E7E1D6] bg-white text-[#3D3832] transition-colors hover:border-[#C8B08A] hover:text-[#11100E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selected Template Summary */}
        <div className="mt-5 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#7D756B]">
                Selected Blueprint
              </p>
              <p className="mt-0.5 text-base font-semibold text-[#11100E]">
                {target.templateTitle}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-[#8C6A36]">
                {target.tierLabel}
              </p>
              {target.priceLabel && (
                <p className="text-sm font-semibold text-[#11100E] tabular-nums">
                  {target.priceLabel} (INR)
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Customization Fields */}
        <div className="mt-5 space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-client-name"
                className="mb-1.5 block text-xs font-medium text-[#3D3832]"
              >
                Your Name
              </label>
              <input
                id="quote-client-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Arjun Verma"
                className="min-h-[44px] w-full rounded-2xl border border-[#E7E1D6] bg-white px-3.5 text-sm text-[#11100E] placeholder:text-[#9C9488] transition-colors focus:border-[#C8B08A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="quote-business-name"
                className="mb-1.5 block text-xs font-medium text-[#3D3832]"
              >
                Brand / Business
              </label>
              <input
                id="quote-business-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g., Luxe Interiors"
                className="min-h-[44px] w-full rounded-2xl border border-[#E7E1D6] bg-white px-3.5 text-sm text-[#11100E] placeholder:text-[#9C9488] transition-colors focus:border-[#C8B08A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-medium text-[#3D3832]">
              Target Launch Timeline
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {TIMELINES.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTimeline(option)}
                  className={`min-h-[40px] rounded-full border px-3 text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                    timeline === option
                      ? 'border-[#1F1C18] bg-[#11100E] text-white'
                      : 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832] hover:border-[#C8B08A] hover:bg-white hover:text-[#11100E]'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="quote-notes"
              className="mb-1.5 block text-xs font-medium text-[#3D3832]"
            >
              Custom Features or Notes (Optional)
            </label>
            <textarea
              id="quote-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., UPI / Stripe payments, custom domain setup, and brand color customization..."
              className="w-full rounded-2xl border border-[#E7E1D6] bg-white p-3.5 text-sm text-[#11100E] placeholder:text-[#9C9488] transition-colors focus:border-[#C8B08A] focus:outline-none"
            />
          </div>
        </div>

        {/* Direct Conversion Actions */}
        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(31,28,24,0.16)] transition-all hover:bg-[#332E28] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Instant WhatsApp Quote</span>
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              {...emailLink}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 text-xs font-semibold text-[#11100E] transition-all hover:border-[#C8B08A] hover:bg-white active:scale-[0.98]"
            >
              <Mail className="h-3.5 w-3.5 text-[#8C6A36]" aria-hidden="true" />
              <span>Email Inquiry</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 text-xs font-semibold text-[#11100E] transition-all hover:border-[#C8B08A] hover:bg-white active:scale-[0.98] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#1F5C46]"
                    aria-hidden="true"
                  />
                  <span className="text-[#1F5C46]">Copied Brief</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#7D756B]" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
