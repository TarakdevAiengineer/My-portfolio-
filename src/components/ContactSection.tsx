import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Server,
  Smartphone,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CONTACT_INFO,
  PROJECT_TYPES,
  SERVICE_OFFERINGS,
} from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { getHireMeEmailLink } from '../utils/email';

const SERVICE_ICONS = {
  globe: Globe,
  smartphone: Smartphone,
  cpu: Cpu,
  server: Server,
};

export interface ServiceInquiryPreset {
  projectType: string;
  serviceName: string;
  rate: string;
}

export interface ContactPrefillState extends ServiceInquiryPreset {
  nonce: number;
}

interface ContactSectionProps {
  prefilledInquiry?: ContactPrefillState | null;
}

export function ContactSection({ prefilledInquiry }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [brief, setBrief] = useState('');
  const [copiedToast, setCopiedToast] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedConfirmation, setSubmittedConfirmation] = useState<string | null>(null);
  const [prefillBanner, setPrefillBanner] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!prefilledInquiry) return;
    if (
      PROJECT_TYPES.includes(
        prefilledInquiry.projectType as (typeof PROJECT_TYPES)[number],
      )
    ) {
      setProjectType(prefilledInquiry.projectType);
    }
    setBrief(
      `Selected System / Package: ${prefilledInquiry.serviceName}\nQuoted Rate: ${prefilledInquiry.rate}\n\nHi TARAK.DEV, I would like to discuss deploying this build for my business.`,
    );
    setFormError(null);
    setSubmittedConfirmation(null);
    setPrefillBanner(
      `Pre-filled inquiry for ${prefilledInquiry.serviceName} (${prefilledInquiry.rate})`,
    );
  }, [prefilledInquiry]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = CONTACT_INFO.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedToast(true);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setCopiedToast(false);
      }, 2600);
    } catch {
      setCopiedToast(false);
    }
  };

  const trimmedName = name.trim();
  const trimmedContactEmail = contactEmail.trim();
  const trimmedBrief = brief.trim();

  const rawEmailSubject = `[${projectType}] Project Inquiry${trimmedName ? ` from ${trimmedName}` : ''}`;
  const rawEmailBody = [
    'Hi TARAK.DEV,',
    '',
    `Name: ${trimmedName || 'Not specified'}`,
    trimmedContactEmail ? `Reply Email / Phone: ${trimmedContactEmail}` : '',
    `Project Type: ${projectType}`,
    '',
    'Project Brief:',
    trimmedBrief || 'I would like to discuss building a new product together.',
  ]
    .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
    .join('\n');

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    rawEmailSubject,
  )}&body=${encodeURIComponent(rawEmailBody)}`;
  const directEmailLink = getHireMeEmailLink();

  const whatsappInquiryText = encodeURIComponent(
    [
      'Hi TARAK.DEV,',
      trimmedName ? `My name is ${trimmedName}.` : '',
      trimmedContactEmail ? `Contact: ${trimmedContactEmail}` : '',
      `Project Type: ${projectType}`,
      trimmedBrief
        ? `Project Brief: ${trimmedBrief}`
        : 'I would like to discuss a new project with you.',
    ]
      .filter(Boolean)
      .join('\n'),
  );

  const formWhatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappInquiryText}`;

  const directWhatsappHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    CONTACT_INFO.defaultWhatsappGreeting,
  )}`;

  const handleSubmitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedName) {
      setFormError('Please enter your name so we know who to reply to.');
      setSubmittedConfirmation(null);
      return;
    }
    if (trimmedBrief.length < 10) {
      setFormError('Please include a brief summary of your project requirements (at least 10 characters).');
      setSubmittedConfirmation(null);
      return;
    }

    setFormError(null);
    setSubmittedConfirmation(
      `Brief validated for ${trimmedName}. Opening pre-filled email draft to ${CONTACT_INFO.email} — or use the direct button below if your mail client did not launch.`,
    );

    const anchor = document.createElement('a');
    anchor.href = mailtoHref;
    anchor.click();
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section Heading */}
          <div className="mb-8 sm:mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#8C6A36] uppercase">
              Services &amp; Direct Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#11100E] sm:text-4xl">
              Let&apos;s Build Your Next Product
            </h2>
          </div>

          {/* Distinct Service Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SERVICE_OFFERINGS.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.icon];
              const accent =
                idx === 0
                  ? 'cyan'
                  : idx === 1
                    ? 'blue'
                    : idx === 2
                      ? 'emerald'
                      : 'blue';

              return (
                <SpotlightCard
                  key={service.id}
                  accent={accent}
                  className="p-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3]">
                      <Icon className="h-5 w-5 text-[#8C6A36]" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-[#11100E]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D3832]">
                      {service.description}
                    </p>
                    <div className="mt-auto pt-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#E7E1D6] pt-3 font-mono text-[10.5px] text-[#3D3832]">
                        {service.deliverables.map((item, i) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            <span>{item}</span>
                            {i < service.deliverables.length - 1 && (
                              <span aria-hidden="true" className="text-[#C8B08A]">
                                &middot;
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Direct Contact Panel & Quick-Inquiry Form */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Email, WhatsApp & Location */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* Direct Email Card */}
              <SpotlightCard accent="cyan" className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]">
                    <Mail className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] tracking-wider text-[#3D3832] uppercase">
                      Direct Email
                    </div>
                    <div className="truncate font-mono text-sm font-semibold text-[#11100E]">
                      {CONTACT_INFO.email}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    {...directEmailLink}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#11100E] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                  >
                    <Mail className="h-4 w-4 text-[#C8B08A]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Send Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-4 py-2.5 text-xs font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                  >
                    {copiedToast ? (
                      <>
                        <Check className="h-4 w-4 text-[#1F5C46]" strokeWidth={1.75} aria-hidden="true" />
                        <span className="text-[#1F5C46]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#8C6A36]" strokeWidth={1.5} aria-hidden="true" />
                        <span>Copy {CONTACT_INFO.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>

              {/* WhatsApp Direct Card */}
              <SpotlightCard accent="emerald" className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]">
                      <MessageCircle className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-mono text-[10.5px] tracking-wider text-[#3D3832] uppercase">
                        WhatsApp Direct
                      </div>
                      <div className="font-mono text-sm font-semibold text-[#11100E] tabular-nums">
                        {CONTACT_INFO.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#3D3832]">
                  Fastest channel for project scoping, architecture discussions,
                  and rapid timeline estimates.
                </p>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#1F5C46]/30 bg-[#1F5C46]/[0.08] px-4 py-2.5 text-xs font-semibold text-[#1F5C46] transition-all duration-150 hover:border-[#1F5C46] hover:bg-[#1F5C46] hover:text-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F5C46]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </SpotlightCard>

              {/* Location & Availability Card */}
              <SpotlightCard accent="blue" className="p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]">
                    <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-mono text-[10.5px] tracking-wider text-[#3D3832] uppercase">
                      Base &amp; Availability
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#11100E]">
                      {CONTACT_INFO.location}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            {/* Right Column: Validated Quick-Inquiry Form */}
            <div className="lg:col-span-7">
              <SpotlightCard accent="cyan" className="h-full p-6 sm:p-8">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#11100E]">
                    Quick Project Brief
                  </h3>
                  <p className="mt-1 text-sm text-[#3D3832]">
                    Share your scope to open a pre-filled brief for email or WhatsApp.
                  </p>
                </div>

                {prefillBanner && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#1F5C46]/25 bg-[#1F5C46]/[0.07] px-3.5 py-2.5 font-mono text-xs text-[#1F5C46]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F5C46]" strokeWidth={1.6} aria-hidden="true" />
                    <span>{prefillBanner}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitForm} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#11100E]"
                      >
                        Your Name <span className="text-[#8C6A36]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder="e.g. Arjun Reddy"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] px-3.5 text-sm text-[#11100E] placeholder:text-[#3D3832]/70 focus:border-[#1F1C18] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-reply"
                        className="block text-xs font-semibold text-[#11100E]"
                      >
                        Your Email or Phone
                      </label>
                      <input
                        id="contact-reply"
                        type="text"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@company.com or +91..."
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] px-3.5 text-sm text-[#11100E] placeholder:text-[#3D3832]/70 focus:border-[#1F1C18] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-semibold text-[#11100E]"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] px-3.5 text-sm text-[#11100E] focus:border-[#1F1C18] focus:bg-white focus:outline-none"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-semibold text-[#11100E]"
                    >
                      Project Brief <span className="text-[#8C6A36]">*</span>
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={5}
                      required
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Share your website, iOS/Android app, 3D showcase, or 24/7 voice automation requirements and target timeline..."
                      className="mt-1.5 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] p-3.5 text-sm text-[#11100E] placeholder:text-[#3D3832]/70 focus:border-[#1F1C18] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" strokeWidth={1.6} aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {submittedConfirmation && (
                    <div
                      role="status"
                      className="space-y-2 rounded-xl border border-[#1F5C46]/25 bg-[#1F5C46]/[0.07] px-4 py-3 text-xs text-[#1F5C46]"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5C46]" strokeWidth={1.6} aria-hidden="true" />
                        <span className="leading-relaxed">{submittedConfirmation}</span>
                      </div>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#11100E] underline decoration-[#C8B08A] underline-offset-4 hover:text-[#8C6A36]"
                      >
                        <span>Open pre-filled mailto:{CONTACT_INFO.email}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#11100E] px-5 py-3 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(31,28,24,0.12)] transition-all duration-150 hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                    >
                      <Send className="h-4 w-4 text-[#C8B08A]" strokeWidth={1.75} aria-hidden="true" />
                      <span>Send via Email</span>
                    </button>

                    <a
                      href={formWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-5 py-3 text-xs font-semibold text-[#11100E] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#1F5C46]" strokeWidth={1.6} aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </form>
              </SpotlightCard>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
