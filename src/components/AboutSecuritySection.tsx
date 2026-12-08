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
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Eyebrow, Heading & Trust Statement */}
          <div className="max-w-4xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#8C6A36] uppercase sm:text-xs">
              CLOUDFLARE SECURITY &amp; EDGE ARCHITECTURE
            </p>
            <h2
              id="security-heading"
              className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#11100E] leading-[1.1] sm:text-4xl lg:text-5xl"
            >
              Custom-Engineered Code. Hardened on Cloudflare Edge.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3D3832] sm:text-base">
              TARAK.DEV is an independent full-stack web, mobile app (iOS &amp;
              Android), and cloud systems engineering studio in Hyderabad,
              India. Every build is custom-engineered from scratch &mdash; never
              recycled templates &mdash; pairing interactive frontend craft with
              Cloudflare edge security, direct senior execution, and 100% client
              ownership.
            </p>
          </div>

          {/* 4 Compact Ownership Indicators */}
          <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
            {TRUST_OWNERSHIP_PILLS.map((pill) => (
              <div
                key={pill}
                className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-4 py-2 text-xs font-medium text-[#11100E] shadow-[0_4px_12px_rgba(31,28,24,0.03)]"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-[#1F5C46]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{pill}</span>
              </div>
            ))}
          </div>

          {/* 4-Card Security Architecture Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SECURITY_ARCHITECTURE_CARDS.map((card) => {
              const Icon = card.icon;
              const isEmerald = card.tone === 'emerald';

              return (
                <ObsidianServiceCard
                  key={card.id}
                  accent={card.accent}
                  className="p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7"
                >
                  <div className="flex h-full flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isEmerald
                            ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] text-[#1F5C46]'
                            : 'border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36]'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      </div>

                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${
                          isEmerald
                            ? 'border-[#1F5C46]/25 bg-[#1F5C46]/[0.07] text-[#1F5C46]'
                            : 'border-[#E7E1D6] bg-[#FAF8F3] text-[#3D3832]'
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[#11100E] sm:text-xl">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#3D3832]">
                      {card.description}
                    </p>
                  </div>
                </ObsidianServiceCard>
              );
            })}
          </div>

          {/* Zero-Lock-In Guarantee Strip */}
          <div className="relative mt-7 overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#FFFDF9] px-5 py-4 shadow-[0_8px_24px_rgba(31,28,24,0.04)] sm:px-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#C8B08A]/70 to-transparent"
            />
            <div className="flex items-start gap-3 sm:items-center">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#1F5C46] sm:mt-0"
                strokeWidth={1.65}
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#3D3832] sm:text-sm">
                <strong className="font-semibold text-[#11100E]">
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
