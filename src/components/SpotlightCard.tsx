import React, { useEffect, useRef, useState } from 'react';

export type SpotlightAccent = 'cyan' | 'blue' | 'pink' | 'emerald';

interface SpotlightCardProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  accent?: SpotlightAccent;
  onClick?: () => void;
  as?: 'div' | 'article' | 'button';
  ariaLabel?: string;
}

const ACCENT_SURFACE_RGBA: Record<SpotlightAccent, string> = {
  cyan: 'rgba(200, 176, 138, 0.14)',
  blue: 'rgba(200, 176, 138, 0.12)',
  pink: 'rgba(200, 176, 138, 0.15)',
  emerald: 'rgba(61, 107, 89, 0.1)',
};

const ACCENT_BORDER_RGBA: Record<SpotlightAccent, string> = {
  cyan: 'rgba(200, 176, 138, 0.72)',
  blue: 'rgba(200, 176, 138, 0.65)',
  pink: 'rgba(200, 176, 138, 0.72)',
  emerald: 'rgba(61, 107, 89, 0.52)',
};

const BORDER_HOVER: Record<SpotlightAccent, string> = {
  cyan: '',
  blue: '',
  pink: '',
  emerald: '',
};

export function SpotlightCard({
  children,
  id,
  className = '',
  accent = 'cyan',
  onClick,
  as = 'div',
  ariaLabel,
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!finePointer) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const baseClasses = `group porcelain-card relative overflow-hidden rounded-3xl transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${BORDER_HOVER[accent]} ${className}`;

  const specularOverlay = finePointer ? (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${ACCENT_SURFACE_RGBA[accent]}, transparent 64%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl p-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(280px circle at ${position.x}px ${position.y}px, ${ACCENT_BORDER_RGBA[accent]}, transparent 72%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
    </>
  ) : null;

  const topSpecularEdge = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A87A]/55 to-transparent"
    />
  );

  if (as === 'button') {
    return (
      <button
        id={id}
        ref={(node) => {
          containerRef.current = node;
        }}
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => finePointer && setOpacity(1)}
        onMouseLeave={() => finePointer && setOpacity(0)}
        className={`${baseClasses} text-left cursor-pointer active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1C18]/40`}
      >
        {topSpecularEdge}
        {specularOverlay}
        <div className="relative z-10 h-full">{children}</div>
      </button>
    );
  }

  if (as === 'article') {
    return (
      <article
        id={id}
        ref={(node) => {
          containerRef.current = node;
        }}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => finePointer && setOpacity(1)}
        onMouseLeave={() => finePointer && setOpacity(0)}
        className={baseClasses}
      >
        {topSpecularEdge}
        {specularOverlay}
        <div className="relative z-10 h-full">{children}</div>
      </article>
    );
  }

  return (
    <div
      id={id}
      ref={(node) => {
        containerRef.current = node;
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => finePointer && setOpacity(1)}
      onMouseLeave={() => finePointer && setOpacity(0)}
      className={baseClasses}
    >
      {topSpecularEdge}
      {specularOverlay}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
