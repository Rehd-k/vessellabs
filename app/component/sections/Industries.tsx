'use client';

import Link from 'next/link';
import { INDUSTRY_DESTINATIONS, resolveIndustryHref } from '@/lib/commerce';

export function Industries() {
  return (
    <section id="industries" className="band-ice px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          Where are you headed?
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
          Tell us what kind of organisation you operate. We&apos;ll help you find the right
          technology.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_DESTINATIONS.map((destination) => (
            <Link
              key={destination.id}
              href={resolveIndustryHref(destination)}
              className="rounded-2xl border border-glass-border bg-surface/60 p-6 text-left transition-colors hover:border-surface-tint"
            >
              <h3 className="font-display text-xl font-semibold text-on-surface">
                {destination.name}
              </h3>
              <p className="mt-2 text-sm text-on-surface-variant">{destination.description}</p>
              {destination.chooser && (
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-surface-tint">
                  Guided selection
                </p>
              )}
            </Link>
          ))}
        </div>

        <Link
          href="/industries"
          className="mt-10 inline-flex text-sm font-medium text-surface-tint hover:underline"
        >
          Browse all destinations →
        </Link>
      </div>
    </section>
  );
}
