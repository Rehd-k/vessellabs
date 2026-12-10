'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionBadge } from '../UIComponents';

export const HeroSection = () => {
  return (
    <section className="band-ocean relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-12">
        <p className="mb-6 font-mono text-xs font-medium tracking-[0.18em] text-horizon uppercase">
          Vessel Studio
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl lg:leading-[1.05]">
          ICT solutions to help your business navigate and grow
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-on-surface-variant md:text-xl">
          Vessel delivers ICT solutions across industries , systems, integration, and a dedicated software
          fleet including Helty, Avira Suite, Shelf Sense, and Super Staff.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/request-demo"
            className="btn-primary-bloom flex h-14 min-w-[150px] items-center justify-center rounded-full px-8 text-base font-semibold"
          >
            Request a demo
          </Link>
          <a
            href="#products"
            className="group flex h-14 items-center gap-2 rounded-full border border-glass-border-hover bg-glass px-8 text-base font-semibold text-on-surface backdrop-blur-sm transition-all hover:bg-glass-hover"
          >
            Explore products
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
