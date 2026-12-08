'use client';

import React from 'react';
import Link from 'next/link';
import { IndustryType } from '@/types';
import { FLEET } from '@/lib/commerce';
import { ArrowRight } from 'lucide-react';

interface DemoHubProps {
  onSelectIndustry: (industry: IndustryType) => void;
}

const AVAILABLE_FLEET = FLEET.filter((product) => product.available);

export const DemoHub: React.FC<DemoHubProps> = () => {
  return (
    <div className="band-sequence w-full">
      <section className="relative overflow-hidden px-5 py-16 md:px-12 md:py-24 xl:px-20">
        <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-80" />
        <div className="relative mx-auto max-w-container-max text-center">
          <div className="mb-8 inline-flex rounded-full border border-surface-tint/30 bg-surface-tint/10 px-4 py-2">
            <span className="text-sm font-semibold text-surface-tint">Product demos</span>
          </div>

          <h1 className="mb-6 font-display text-4xl font-bold text-primary md:text-6xl">See Our Fleet in Action</h1>
          <p className="mx-auto mb-8 max-w-3xl text-xl text-on-surface-variant">
            Choose a product and explore how it fits your industry.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12">
            <h2 className="mb-4 font-display text-3xl font-bold text-primary md:text-4xl">Select a product</h2>
            <p className="text-lg text-on-surface-variant">
              Each product is built for a specific industry. Pick one to get started.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {AVAILABLE_FLEET.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="ice-card glass-card-interactive group rounded-2xl p-8 text-left"
              >
                <p className="mb-1 text-lg font-bold text-on-surface">{product.name}</p>
                <p className="mb-3 text-xs text-on-surface-variant">{product.industryLabel}</p>
                <p className="mb-3 text-sm font-semibold text-on-surface">{product.tagline}</p>
                <p className="mb-6 line-clamp-2 text-sm text-on-surface-variant">
                  {product.description}
                </p>
                <div className="flex items-center gap-2 font-semibold text-surface-tint transition-all group-hover:gap-3">
                  <span>Explore product</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-glass-border bg-surface-low/30 px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-10 md:grid-cols-3">
          {[
            {
              value: String(AVAILABLE_FLEET.length),
              title: 'Industry products',
              body: 'ICT tools across healthcare, hospitality, retail, and more',
            },
            {
              value: '1',
              title: 'Uyo-based team',
              body: 'A local team that understands your operations and responds quickly',
            },
            {
              value: '24h',
              title: 'Response time',
              body: 'We will contact you within 24 hours to schedule your demo',
            },
          ].map((stat) => (
            <div key={stat.title}>
              <div className="mb-2 font-display text-4xl font-bold text-surface-tint">{stat.value}</div>
              <h3 className="mb-2 font-display text-lg font-bold text-on-surface">{stat.title}</h3>
              <p className="text-on-surface-variant">{stat.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="glass-card mx-auto max-w-container-max rounded-3xl px-6 py-12 text-center">
          <h3 className="mb-4 font-display text-3xl font-bold text-primary md:text-4xl">Not sure which product fits?</h3>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-on-surface-variant">
            Tell us about your business and we&apos;ll recommend the right Vessel.
          </p>
          <Link href="/contact" className="btn-primary-bloom inline-block rounded-full px-8 py-3 font-semibold">
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
};
