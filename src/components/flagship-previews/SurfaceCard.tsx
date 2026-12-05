import React, { useRef, useState } from 'react';

export type ObsidianCardAccent = 'cyan' | 'blue' | 'pink' | 'emerald';

interface ObsidianServiceCardProps {
  children: React.ReactNode;
  accent?: ObsidianCardAccent;
  featured?: boolean;
  className?: string;
}

const SURFACE_GLOW: Record<ObsidianCardAccent, string> = {
  cyan: 'rgba(56, 189, 248, 0.085)',
  blue: 'rgba(56, 189, 248, 0.075)',
  pink: 'rgba(248, 250, 252, 0.055)',
  emerald: 'rgba(52, 211, 153, 0.075)',
};

const BORDER_GLOW_SECONDARY: Record<ObsidianCardAccent, string> = {
  cyan: 'rgba(248, 250, 252, 0.22)',
  blue: 'rgba(56, 189, 248, 0.28)',
  pink: 'rgba(56, 189, 248, 0.26)',
  emerald: 'rgba(52, 211, 153, 0.28)',
};

export function ObsidianServiceCard({
  children,
  accent = 'cyan',
  featured = false,
  className = '',
}: ObsidianServiceCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setActive(true);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActive(false)}
      onPointerCancel={() => setActive(false)}
      className={`group/obsidian relative overflow-hidden rounded-2xl border bg-[#0A0E17]/90 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 focus-within:border-[#38bdf8]/40 ${
        featured
          ? 'border-[#38bdf8]/30 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_24px_60px_-24px_rgba(0,0,0,0.94),0_0_32px_-18px_rgba(56,189,248,0.22)] hover:border-[#38bdf8]/45'
          : 'border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),0_20px_54px_-26px_rgba(0,0,0,0.9)] hover:border-white/[0.16]'
      } ${className}`}
    >
      {/* Razor-Thin Top-Edge Specular Rim Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.18] to-transparent"
      />

      {/* Desktop-Only Pointer Radial Surface Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${SURFACE_GLOW[accent]}, transparent 64%)`,
        }}
      />

      {/* Crisp 1px Masked Spotlight Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl p-px transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(260px circle at ${coords.x}px ${coords.y}px, rgba(56, 189, 248, 0.55), ${BORDER_GLOW_SECONDARY[accent]} 52%, transparent 74%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
