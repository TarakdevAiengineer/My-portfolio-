import React, { useRef, useState } from 'react';

export type ObsidianCardAccent = 'cyan' | 'blue' | 'pink' | 'emerald';

interface ObsidianServiceCardProps {
  children: React.ReactNode;
  accent?: ObsidianCardAccent;
  featured?: boolean;
  className?: string;
}

const SURFACE_GLOW: Record<ObsidianCardAccent, string> = {
  cyan: 'rgba(200, 176, 138, 0.13)',
  blue: 'rgba(200, 176, 138, 0.11)',
  pink: 'rgba(200, 176, 138, 0.13)',
  emerald: 'rgba(61, 107, 89, 0.09)',
};

const BORDER_GLOW_SECONDARY: Record<ObsidianCardAccent, string> = {
  cyan: 'rgba(200, 176, 138, 0.55)',
  blue: 'rgba(200, 176, 138, 0.45)',
  pink: 'rgba(200, 176, 138, 0.52)',
  emerald: 'rgba(61, 107, 89, 0.48)',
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
      className={`group/obsidian porcelain-card relative overflow-hidden rounded-3xl transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        featured
          ? 'ring-1 ring-[#C5A87A]/35'
          : ''
      } ${className}`}
    >
      {/* Subtle Champagne Top Hairline Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A87A]/65 to-transparent"
      />

      {/* Desktop-Only Warm Pearl Pointer Surface Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${SURFACE_GLOW[accent]}, transparent 64%)`,
        }}
      />

      {/* Crisp 1px Masked Champagne Hover Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl p-px transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, rgba(200, 176, 138, 0.78), ${BORDER_GLOW_SECONDARY[accent]} 52%, transparent 74%)`,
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
