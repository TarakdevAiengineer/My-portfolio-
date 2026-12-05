import {
  CheckCircle2,
  Database,
  KeyRound,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ObsidianServiceCard,
  type ObsidianCardAccent,
} from './flagship-previews/SurfaceCard';

const TRUST_OWNERSHIP_PILLS = [
  'Direct Senior Execution (Zero Outsourcing)',
  '100% Client Code & Account Ownership',
  'Cloudflare Edge Hardened',
  'Live Production Proof',
] as const;

interface SecurityArchitectureCard {
  id: string;
  title: string;
  tag: string;
  description: string;
  accent: ObsidianCardAccent;
  tone: 'cyan' | 'emerald';
  icon: typeof ShieldCheck;
}

const SECURITY_ARCHITECTURE_CARDS: SecurityArchitectureCard[] = [
  {
    id: 'cloudflare-ddos',
    title: 'Cloudflare Edge & DDoS Shield',
    tag: 'WAF • SSL/TLS • BOT MITIGATION',
    description:
      'Global edge firewall rules, automated DDoS absorption, strict end-to-end HTTPS encryption, and intelligent rate limiting keeping client platforms fast and online 24/7.',
    accent: 'cyan',
    tone: 'cyan',
    icon: ShieldCheck,
  },
  {
    id: 'zero-exposure-vault',
    title: 'Zero-Exposure API Proxy Vault',
    tag: 'CLOUDFLARE WORKERS',
    description:
      'All payment secrets, database credentials, and third-party model keys execute strictly inside serverless Cloudflare Workers — completely hidden from browser inspection and client-side leaks.',
    accent: 'emerald',
    tone: 'emerald',
    icon: KeyRound,
  },
  {
    id: 'auth-db-isolation',
    title: 'Auth & Session Isolation',
    tag: 'FIREBASE AUTH • ACCESS RULES',
    description:
      'Strict authorized-domain locks, role-based admin boundaries, single-device session controls, and locked database rules keeping user records and admin dashboards protected.',
    accent: 'blue',
    tone: 'cyan',
    icon: Database,
  },
  {
    id: 'verified-payments-guardrails',
    title: 'Verified Payments & Quota Guardrails',
    tag: 'UPI WEBHOOKS • RATE CAPS',
    description:
      'Server-side UPI payment verification, automated credit ledgers, and hard API usage caps preventing checkout spoofing and runaway third-party bills.',
    accent: 'emerald',
    tone: 'emerald',
    icon: Lock,
  },
];

export function AboutSecuritySection() {
  return (
    <section
      id="security"
      aria-labelledby="security-heading"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow, Heading & Trust Statement */}
          <div className="max-w-4xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#38bdf8] uppercase sm:text-xs">
              CLOUDFLARE SECURITY &amp; EDGE ARCHITECTURE
            </p>
            <h2
              id="security-heading"
              className="mt-2.5 text-3xl font-bold tracking-[-0.03em] text-white leading-[1.1] sm:text-4xl lg:text-5xl"
            >
              Custom-Engineered Code. Hardened on Cloudflare Edge.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              TAARAK.DEV is an independent full-stack web, mobile app (iOS &amp;
              Android), and cloud systems engineering studio in Hyderabad,
              India. Every build is custom-engineered from scratch — never
              recycled templates — pairing interactive frontend craft with
              Cloudflare edge security, direct senior execution, and 100% client
              ownership.
            </p>
          </div>

          {/* 4 Compact Ownership Indicators */}
          <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
            {TRUST_OWNERSHIP_PILLS.map((pill) => (
              <div
                key={pill}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0A0E17]/85 px-3.5 py-2 text-xs font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{pill}</span>
              </div>
            ))}
          </div>

          {/* 4-Card Security Architecture Grid (2x2 desktop, stacked mobile) */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SECURITY_ARCHITECTURE_CARDS.map((card) => {
              const Icon = card.icon;
              const isEmerald = card.tone === 'emerald';

              return (
                <ObsidianServiceCard
                  key={card.id}
                  accent={card.accent}
                  className="p-6 sm:p-7"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isEmerald
                            ? 'border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300'
                            : 'border-[#38bdf8]/30 bg-[#38bdf8]/[0.08] text-[#38bdf8]'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                      </div>

                      <span
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${
                          isEmerald
                            ? 'border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-200'
                            : 'border-[#38bdf8]/25 bg-[#38bdf8]/[0.06] text-sky-200'
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {card.description}
                    </p>
                  </div>
                </ObsidianServiceCard>
              );
            })}
          </div>

          {/* Zero-Lock-In Guarantee Strip */}
          <div className="relative mt-7 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0A0E17]/90 px-5 py-4 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] sm:px-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/35 to-transparent"
            />
            <div className="flex items-start gap-3 sm:items-center">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300 sm:mt-0"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                <strong className="font-semibold text-white">
                  Your infrastructure stays in your name:
                </strong>{' '}
                every platform ships inside your own accounts with clean
                handover documentation and direct senior engineer support.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
