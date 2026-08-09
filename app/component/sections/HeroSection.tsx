'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionBadge } from '../UIComponents';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-90" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-accent-violet/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-12">
        <p className="mb-4 font-display text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl">
          Vessel
        </p>
        <SectionBadge className="mb-6 border border-surface-tint/30 bg-surface-tint/10 text-surface-tint">
          Built in Nigeria. Smooth sailing across industries.
        </SectionBadge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-4xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
          ICT Solutions to Help Your Business Navigate and Grow
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-on-surface-variant sm:text-lg">
          Vessel delivers ICT solutions across industries — systems, integration, and a dedicated software fleet including Helty, Avira Suite, Shelf Sense, and Super Staff. Not a one-size-fits-all ship.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/request-demo"
            className="btn-primary-bloom flex h-14 min-w-[150px] items-center justify-center rounded-full px-8 text-base font-bold"
          >
            All Aboard (Request Demo)
          </Link>
          <a
            href="#products"
            className="group flex h-14 items-center gap-2 rounded-full border border-glass-border-hover bg-glass px-8 text-base font-bold text-on-surface backdrop-blur-sm transition-all hover:bg-glass-hover"
          >
            Explore the Fleet
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
