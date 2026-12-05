import { InstagramIcon, SOCIAL_LINKS, YouTubeIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="inline-flex items-center text-base font-bold tracking-tight whitespace-nowrap"
          >
            <span className="text-white">TAARAK</span>
            <span className="text-[#38bdf8]">.DEV</span>
          </a>
          <p className="mt-1.5 font-mono text-xs text-slate-400">
            &copy; 2026 TAARAK.DEV
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-slate-400">
          <a
            href="#tarak3d-studio"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Flagship
          </a>
          <a
            href="#ai-labs"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Deployed
          </a>
          <a
            href="#built-apps"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Built Apps
          </a>
          <a
            href="#templates"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Websites
          </a>
          <a
            href="#pricing"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Pricing
          </a>
          <a
            href="#estimator"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Estimate
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-[#38bdf8]"
          >
            Contact
          </a>
          <a
            href="mailto:tarakdevp@gmail.com"
            className="font-mono text-slate-300 transition-colors hover:text-[#38bdf8]"
          >
            tarakdevp@gmail.com
          </a>

          {/* Preserved Social Links (Monochrome 1.5px SVG with Subtle Cyan Hover) */}
          <div className="flex items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#38bdf8]/50 hover:text-[#38bdf8]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#38bdf8]/50 hover:text-[#38bdf8]"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
