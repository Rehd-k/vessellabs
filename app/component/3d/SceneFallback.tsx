'use client';

import { getScenePalette, type SceneMode } from './sceneTheme';

/**
 * Static cinematic fallback when WebGL is unavailable or the scene fails to boot.
 */
export function SceneFallback({
  className,
  mode = 'dark',
}: {
  className?: string;
  mode?: SceneMode;
}) {
  const palette = getScenePalette(mode).fallback;

  return (
    <div
      className={className}
      aria-hidden
      style={{ background: palette.gradient }}
    >
      <div className="absolute inset-0 flex items-center justify-end pr-[8%] opacity-50">
        <svg
          viewBox="0 0 240 140"
          className="h-36 w-56"
          style={{ color: palette.silhouette, opacity: 0.4 }}
          fill="currentColor"
          aria-hidden
        >
          <path d="M20 95 L200 95 L170 110 L40 110 Z" />
          <path d="M120 20 L120 95" stroke="currentColor" strokeWidth="3" fill="none" />
          <path d="M120 25 L175 90 L120 90 Z" opacity="0.7" />
          <path d="M120 35 L85 90 L120 90 Z" opacity="0.5" />
        </svg>
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: palette.wash }}
      />
    </div>
  );
}
