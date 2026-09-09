'use client';

import React from 'react';
import Link from 'next/link';
import { IndustryType } from '@/types';
import { DEMO_CONFIGS } from './demoConstants';
import { PRODUCT_LIST } from '../constants';
import { ArrowRight } from 'lucide-react';

interface DemoHubProps {
  onSelectIndustry: (industry: IndustryType) => void;
}

const IndustryCard = ({
  industry,
  onSelect,
}: {
  industry: IndustryType;
  onSelect: (industry: IndustryType) => void;
}) => {
  const config = DEMO_CONFIGS[industry];
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(industry)}
      className="glass-card glass-card-interactive group relative overflow-hidden rounded-2xl p-8 text-left"
    >
      <div className="relative z-10">
        <div
          className={`mb-4 inline-flex rounded-lg p-3 transition-transform group-hover:scale-110 ${config.colors.secondary} ${config.colors.text}`}
        >
          <Icon className="h-8 w-8" />
        </div>

        <p className={`mb-1 text-lg font-bold ${config.colors.text}`}>{config.productName}</p>
        <p className="mb-2 text-xs text-on-surface-variant">{config.name}</p>
        <p className="mb-3 text-sm font-semibold text-on-surface">{config.tagline}</p>
        <p className="mb-6 line-clamp-2 text-sm text-on-surface-variant">{config.description}</p>

        <div className="flex items-center gap-2 font-semibold text-surface-tint transition-all group-hover:gap-3">
          <span>View Demo</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </button>
  );
};

export const DemoHub: React.FC<DemoHubProps> = ({ onSelectIndustry }) => {
  return (
    <div className="w-full">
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
            {PRODUCT_LIST.map((product) => (
              <IndustryCard key={product.id} industry={product.id} onSelect={onSelectIndustry} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-glass-border bg-surface-low/30 px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-container-max grid-cols-1 gap-10 md:grid-cols-3">
          {[
            {
              value: '10',
              title: 'Industry products',
              body: 'ICT tools across healthcare, hospitality, retail, and more',
            },
            {
              value: '1',
              title: 'Lagos-based team',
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
