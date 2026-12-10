import type { Metadata } from 'next';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';
import {
  INDUSTRY_DESTINATIONS,
  resolveIndustryHref,
} from '@/lib/commerce';

export const metadata: Metadata = {
  title: 'Industries , Vessel',
  description:
    'Find the right Vessel for your organisation , healthcare, diagnostics, retail, hospitality, enterprise, and custom engineering.',
};

export default function IndustriesIndexPage() {
  return (
    <SecondaryPageShell rhythm="ice">
      <section className="px-5 pb-8 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
            Destinations
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-on-surface md:text-5xl">
            Where are you headed?
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
            Tell us what kind of organisation you operate. We&apos;ll help you find the right
            technology , without needing to know our product names first.
          </p>
        </div>
      </section>

      <section className="px-5 pb-20 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-container-max gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_DESTINATIONS.map((destination) => (
            <Link
              key={destination.id}
              href={resolveIndustryHref(destination)}
              className="rounded-2xl border border-glass-border bg-surface/60 p-6 transition-colors hover:border-surface-tint"
            >
              <h2 className="font-display text-xl font-semibold text-on-surface">
                {destination.name}
              </h2>
              <p className="mt-2 text-sm text-on-surface-variant">{destination.description}</p>
              {destination.chooser && (
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-surface-tint">
                  Guided selection
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>
    </SecondaryPageShell>
  );
}
