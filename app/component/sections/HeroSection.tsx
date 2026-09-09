'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionBadge } from '../UIComponents';

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-90" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-accent-violet/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-12">
        <SectionBadge className="mb-6 border border-surface-tint/30 bg-surface-tint/10 text-surface-tint">
          Built in Nigeria. Serving teams across industries.
        </SectionBadge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-on-surface sm:text-4xl md:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
          ICT solutions to help your business navigate and grow
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-on-surface-variant sm:text-lg">
          Vessel delivers ICT solutions across industries — systems, integration, and a dedicated software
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
