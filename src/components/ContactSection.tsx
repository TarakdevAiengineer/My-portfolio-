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
      `Selected System / Package: ${prefilledInquiry.serviceName}\nQuoted Rate: ${prefilledInquiry.rate}\n\nHi TAARAK.DEV, I would like to discuss deploying this build for my business.`,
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
    'Hi TAARAK.DEV,',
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
      'Hi TAARAK.DEV,',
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
    <section id="contact" className="relative scroll-mt-24 border-t border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Section Heading */}
          <div className="mb-8 sm:mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#38bdf8] uppercase">
              Services &amp; Direct Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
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
                  className="p-6"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-[#38bdf8]" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold tracking-[-0.02em] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                    <div className="mt-auto pt-4">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/[0.07] pt-3 font-mono text-[10.5px] text-slate-400">
                        {service.deliverables.map((item, i) => (
                          <span key={item} className="inline-flex items-center gap-2">
                            <span>{item}</span>
                            {i < service.deliverables.length - 1 && (
                              <span aria-hidden="true" className="text-slate-600">
                                ·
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
            {/* Left Column: Email, WhatsApp & Location + Preserved Socials */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* Direct Email Card */}
              <SpotlightCard accent="cyan" className="p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#38bdf8]">
                    <Mail className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10.5px] tracking-wider text-slate-400 uppercase">
                      Direct Email
                    </div>
                    <div className="truncate font-mono text-sm font-medium text-white">
                      {CONTACT_INFO.email}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    {...directEmailLink}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#38bdf8] px-4 py-2.5 text-xs font-semibold text-[#05070B] transition-colors duration-150 hover:bg-[#7dd3fc] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>Send Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors duration-150 hover:border-[#38bdf8]/45 hover:bg-white/[0.08] hover:text-white cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    {copiedToast ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" strokeWidth={1.75} aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#38bdf8]" strokeWidth={1.5} aria-hidden="true" />
                        <span>Copy {CONTACT_INFO.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>

              {/* WhatsApp Direct Card (Preserved) */}
              <SpotlightCard accent="emerald" className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                      <MessageCircle className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-mono text-[10.5px] tracking-wider text-slate-400 uppercase">
                        WhatsApp Direct
                      </div>
                      <div className="font-mono text-sm font-medium text-white tabular-nums">
                        {CONTACT_INFO.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Fastest channel for project scoping, architecture discussions,
                  and rapid timeline estimates.
                </p>

                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition-colors duration-150 hover:border-emerald-400/60 hover:bg-emerald-400/18 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </SpotlightCard>

              {/* Location & Availability Card */}
              <SpotlightCard accent="blue" className="p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#38bdf8]">
                    <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-mono text-[10.5px] tracking-wider text-slate-400 uppercase">
                      Base &amp; Availability
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white">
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
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-white">
                    Quick Project Brief
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Share your scope to open a pre-filled brief for email or WhatsApp.
                  </p>
                </div>

                {prefillBanner && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/[0.08] px-3.5 py-2.5 font-mono text-xs text-sky-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38bdf8]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{prefillBanner}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitForm} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Your Name <span className="text-[#38bdf8]">*</span>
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
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#05070B]/90 px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-reply"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Your Email or Phone
                      </label>
                      <input
                        id="contact-reply"
                        type="text"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@company.com or +91..."
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#05070B]/90 px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#05070B] px-3.5 text-sm text-white focus:border-[#38bdf8] focus:outline-none"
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
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Project Brief <span className="text-[#38bdf8]">*</span>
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
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#05070B]/90 p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" strokeWidth={1.5} aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {submittedConfirmation && (
                    <div
                      role="status"
                      className="space-y-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-100"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
                        <span className="leading-relaxed">{submittedConfirmation}</span>
                      </div>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#38bdf8] underline decoration-[#38bdf8]/40 underline-offset-4 hover:text-white"
                      >
                        <span>Open pre-filled mailto:{CONTACT_INFO.email}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#38bdf8] px-5 py-3 text-xs font-semibold text-[#05070B] transition-colors duration-150 hover:bg-[#7dd3fc] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span>Send via Email</span>
                    </button>

                    <a
                      href={formWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-xs font-semibold text-emerald-200 transition-colors duration-150 hover:border-emerald-400/60 hover:bg-emerald-400/18 hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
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
