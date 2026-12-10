'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useHeroScrollProgress } from '../animations/HeroSequence';
import { getScenePalette } from '../3d/sceneTheme';
import { BrandSpinner } from '../BrandSpinner';

const VesselScene = dynamic(
  () => import('../3d/VesselScene').then((m) => m.VesselScene),
  {
    ssr: false,
    loading: () => <HeroSceneLoading />,
  },
);

function HeroSceneLoading() {
  const gradient = getScenePalette('dark').fallback.gradient;
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: gradient }}
    >
      <BrandSpinner size={88} tone="light" label="Loading scene" />
    </div>
  );
}

export function Hero() {
  const progressRef = useHeroScrollProgress('#hero-scroll-track');

  return (
    // 200svh: first ~1 viewport of scroll drives the ship; next scroll releases the page.
    // Track is ocean-coloured so the sticky scrub distance never flashes the ice page bg.
    <div id="hero-scroll-track" className="relative h-[200svh] bg-[#071725]">
      <section className="band-ocean sticky top-0 h-[100svh] overflow-hidden">
        <VesselScene progressRef={progressRef} className="absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto flex h-full max-w-container-max flex-col justify-center px-5 pb-24 pt-28 md:px-12 xl:px-20">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#39D6C1]">
              Engineering what&apos;s next
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-[#F4F8FA] md:text-5xl lg:text-6xl">
              Every great destination begins with a vessel.
            </h1>
            <p className="mt-5 max-w-md text-base text-[#A9BBC7] md:text-lg">
              We build intelligent technology that carries businesses, industries and ambitious ideas
              further.
            </p>
            <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
              <Link
                href="/configure"
                className="btn-primary-bloom inline-flex min-h-12 items-center rounded-full px-6 text-sm font-semibold"
              >
                Start a project →
              </Link>
              <Link
                href="/products"
                className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-6 text-sm font-semibold text-[#F4F8FA] transition-colors hover:border-[#39D6C1] hover:text-[#39D6C1]"
              >
                Explore solutions
              </Link>
            </div>
            <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.28em] text-[#A9BBC7]/80">
              Vessel , technology &amp; engineering
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#A9BBC7]">
            Scroll to explore
          </p>
        </div>
      </section>
    </div>
  );
}
