import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  INDUSTRY_CATALOG,
  type IndustryDefinition,
} from './industries/industryCatalog';
import { IndustryDemoModal } from './industries/IndustryDemoModal';

export function IndustriesServedSection() {
  const [activeIndustry, setActiveIndustry] =
    useState<IndustryDefinition | null>(null);

  return (
    <>
      <section
        id="industries"
        aria-labelledby="industries-heading"
        className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#8C6A36] uppercase sm:text-xs">
                Domain Coverage
              </p>
              <h2
                id="industries-heading"
                className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-[#11100E] leading-[1.12] sm:text-4xl"
              >
                Industries &amp; Markets We Serve
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
                Custom websites and autonomous AI workflows tailored to real-world
                verticals across India and global remote markets. Tap any industry
                below to explore a full interactive demo website.
              </p>
            </div>

            {/* Pure White Interactive Industry Demo Cards */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {INDUSTRY_CATALOG.map((industry) => {
                const Icon = industry.icon;
                return (
                  <button
                    key={industry.id}
                    type="button"
                    onClick={() => setActiveIndustry(industry)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E7E1D6] bg-white px-4 py-3.5 text-left shadow-[0_6px_18px_rgba(31,28,24,0.04)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#C8B08A] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#8C6A36] transition-colors group-hover:border-[#C8B08A] group-hover:text-[#11100E]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold leading-snug text-[#11100E] sm:text-[13.5px]">
                        {industry.label}
                      </span>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-2.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-[#3D3832] transition-all group-hover:border-[#1F1C18] group-hover:bg-[#11100E] group-hover:text-white">
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <IndustryDemoModal
        industry={activeIndustry}
        onClose={() => setActiveIndustry(null)}
      />
    </>
  );
}
