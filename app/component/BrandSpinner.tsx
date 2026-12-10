'use client';

import { memo, useEffect, useRef } from 'react';

interface BrandSpinnerProps {
  size?: number;
  className?: string;
  tone?: 'light' | 'dark';
  label?: string;
}

/** Spinning just_wheel mark , rAF rotate so progress re-renders / reduced-motion CSS cannot freeze it. */
export const BrandSpinner = memo(function BrandSpinner({
  size = 72,
  className = '',
  tone = 'light',
  label = 'Loading',
}: BrandSpinnerProps) {
  const wheelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wheelRef.current;
    if (!el) return;

    let angle = 0;
    let frame = 0;
    let last = performance.now();
    const degreesPerMs = 360 / 1800;

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      angle = (angle + degreesPerMs * dt) % 360;
      el.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={['flex flex-col items-center justify-center gap-3', className]
        .filter(Boolean)
        .join(' ')}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div
        ref={wheelRef}
        className="will-change-transform"
        style={{
          width: size,
          height: size,
          transformOrigin: '50% 50%',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG spinner mark */}
        <img
          src="/logo/just_wheel.svg"
          alt=""
          width={size}
          height={size}
          aria-hidden
          className={['h-full w-full object-contain', tone === 'light' ? 'brightness-0 invert' : '']
            .filter(Boolean)
            .join(' ')}
          decoding="async"
          draggable={false}
        />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
});
