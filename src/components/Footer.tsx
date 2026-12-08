import { InstagramIcon, SOCIAL_LINKS, YouTubeIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="relative border-t border-[#E7E0D4] bg-gradient-to-b from-white to-[#FDFBF7] py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.98)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A87A]/55 to-transparent"
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <a
            href="#top"
            className="inline-flex items-center font-display text-xl font-semibold tracking-[-0.02em] whitespace-nowrap"
          >
            <span className="text-[#11100E]">TARAK</span>
            <span className="italic text-[#8C6A36]">.DEV</span>
          </a>
          <p className="mt-1.5 font-mono text-xs font-medium text-[#575047]">
            &copy; 2026 TARAK.DEV
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold text-[#3D3832]">
          <a
            href="#tarak3d-studio"
            className="transition-colors hover:text-[#11100E]"
          >
            Flagship
          </a>
          <a
            href="#ai-labs"
            className="transition-colors hover:text-[#11100E]"
          >
            Deployed
          </a>
          <a
            href="#built-apps"
            className="transition-colors hover:text-[#11100E]"
          >
            Built Apps
          </a>
          <a
            href="#templates"
            className="transition-colors hover:text-[#11100E]"
          >
            Websites
          </a>
          <a
            href="#pricing"
            className="transition-colors hover:text-[#11100E]"
          >
            Pricing
          </a>
          <a
            href="#estimator"
            className="transition-colors hover:text-[#11100E]"
          >
            Estimate
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-[#11100E]"
          >
            Contact
          </a>
          <a
            href="mailto:TarakDev@gmail.com"
            className="font-mono font-medium text-[#11100E] transition-colors hover:text-[#8C6A36]"
          >
            TarakDev@gmail.com
          </a>

          <div className="flex items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E1D6] bg-[#F7F4EE] text-[#1F1C18] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E1D6] bg-[#F7F4EE] text-[#1F1C18] transition-all duration-150 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97]"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
