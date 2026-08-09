import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../constants';
import { IndustryType } from '@/types';
import Image from 'next/image';

export const CLIENTS = [
  { name: 'Ibom Multi Specialty Hospital', product: 'Helty', industry: 'Healthcare' },
  { name: 'Grand Azure Hotels', product: 'Avira Suite', industry: 'Hospitality' },
  { name: 'FreshMart Nigeria', product: 'Shelf Sense', industry: 'Supermarkets' },
  { name: 'Lagos State University', product: 'Super Staff', industry: 'Education' },
  { name: 'Westfield Retail Group', product: 'ShopPulse', industry: 'Retail' },
];

interface HubViewProps {
  onSelect: (id: IndustryType) => void;
}

const GLOW_CLASS: Partial<Record<IndustryType, string>> = {
  [IndustryType.HEALTHCARE]: 'industry-glow-healthcare',
  [IndustryType.ACCOUNTING]: 'industry-glow-finance',
  [IndustryType.HOSPITALITY]: 'industry-glow-hospitality',
  [IndustryType.RETAIL]: 'industry-glow-retail',
  [IndustryType.SUPERMARKETS]: 'industry-glow-retail',
  [IndustryType.EDUCATION]: 'industry-glow-education',
  [IndustryType.MANUFACTURING]: 'industry-glow-manufacturing',
};

const ACCENT_TEXT: Partial<Record<IndustryType, string>> = {
  [IndustryType.HEALTHCARE]: 'text-cyan-500 dark:text-surface-tint',
  [IndustryType.ACCOUNTING]: 'text-emerald-500',
  [IndustryType.HOSPITALITY]: 'text-amber-500',
  [IndustryType.RETAIL]: 'text-rose-400',
  [IndustryType.SUPERMARKETS]: 'text-rose-400',
  [IndustryType.EDUCATION]: 'text-violet-400',
  [IndustryType.MANUFACTURING]: 'text-slate-400',
  [IndustryType.DISTRIBUTION]: 'text-indigo-400',
  [IndustryType.LOGISTICS]: 'text-amber-600',
  [IndustryType.RealEstate]: 'text-cyan-600',
};

const HUB_FEATURED: IndustryType[] = [
  IndustryType.HEALTHCARE,
  IndustryType.ACCOUNTING,
  IndustryType.HOSPITALITY,
  IndustryType.RETAIL,
  IndustryType.EDUCATION,
  IndustryType.MANUFACTURING,
];

const IndustryCard = ({
  industry,
  onSelect,
  compact = false,
}: {
  industry: (typeof INDUSTRIES)[keyof typeof INDUSTRIES];
  onSelect: (id: IndustryType) => void;
  compact?: boolean;
}) => {
  const Icon = industry.icon;
  const glow = GLOW_CLASS[industry.id] ?? 'industry-glow-default';
  const accent = ACCENT_TEXT[industry.id] ?? 'text-surface-tint';

  return (
    <button
      type="button"
      onClick={() => onSelect(industry.id)}
      className={`glass-card group flex h-full w-full cursor-pointer flex-col rounded-xl text-left ${glow} ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className={`mb-2 flex items-center gap-2 ${compact ? 'mb-2' : 'mb-3'}`}>
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-surface-high/60 ${accent} ${
            compact ? 'h-9 w-9' : 'h-10 w-10'
          }`}
        >
          <Icon className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
        </span>
        <p className={`font-bold uppercase tracking-widest ${accent} ${compact ? 'text-[10px]' : 'text-xs'}`}>
          {industry.name}
        </p>
      </div>
      <h3
        className={`mb-1.5 font-display font-bold text-on-surface transition-colors group-hover:text-primary ${
          compact ? 'text-base' : 'text-lg'
        }`}
      >
        {industry.productName}
      </h3>
      <p
        className={`mb-3 flex-1 text-on-surface-variant ${
          compact ? 'line-clamp-2 text-xs' : 'line-clamp-3 text-xs sm:text-sm'
        }`}
      >
        {industry.description}
      </p>
      <div className={`mt-auto flex items-center font-semibold text-on-surface ${compact ? 'text-xs' : 'text-sm'}`}>
        Learn more <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
      </div>
    </button>
  );
};

/** Desktop hub layout: 3×3 grid so cards never overlay, still reads as hub-and-spoke */
const HubSpokeVisualizer = ({ onSelect }: { onSelect: (id: IndustryType) => void }) => {
  const [tl, tr, ml, mr, bl, br] = HUB_FEATURED.map((id) => INDUSTRIES[id]);

  return (
    <div className="relative mx-auto mb-14 hidden w-full max-w-5xl xl:block">
      {/* Connector lines behind the grid */}
      <svg
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1000 720"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path className="marching-ants fill-none stroke-outline-variant/35" d="M500 360 L180 120" strokeWidth="1.5" />
        <path className="marching-ants fill-none stroke-outline-variant/35" d="M500 360 L820 120" strokeWidth="1.5" />
        <path className="marching-ants fill-none stroke-outline-variant/35" d="M500 360 L120 360" strokeWidth="1.5" />
        <path className="marching-ants fill-none stroke-outline-variant/35" d="M500 360 L880 360" strokeWidth="1.5" />
        <path className="marching-ants fill-none stroke-outline-variant/35" d="M500 360 L180 600" strokeWidth="1.5" />
        <path className="marching-ants fill-none stroke-outline-variant/35" d="M500 360 L820 600" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 grid grid-cols-3 gap-x-10 gap-y-12">
        <IndustryCard industry={tl} onSelect={onSelect} compact />
        <div aria-hidden className="min-h-px" />
        <IndustryCard industry={tr} onSelect={onSelect} compact />

        <IndustryCard industry={ml} onSelect={onSelect} compact />
        <div className="flex items-center justify-center">
          <div className="glass-card relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-surface-tint/25 shadow-[0_0_50px_rgba(0,219,233,0.15)]">
            <Image src="/icon.svg" alt="Vessel hub" width={40} height={40} className="h-10 w-10" />
            <div className="hub-ping absolute inset-0 rounded-full border border-surface-tint/20" />
          </div>
        </div>
        <IndustryCard industry={mr} onSelect={onSelect} compact />

        <IndustryCard industry={bl} onSelect={onSelect} compact />
        <div aria-hidden className="min-h-px" />
        <IndustryCard industry={br} onSelect={onSelect} compact />
      </div>
    </div>
  );
};

const IndustryGrid = ({ onSelect }: { onSelect: (id: IndustryType) => void }) => {
  return (
    <section id="products" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Our Fleet
          </h2>
          <p className="mx-auto max-w-2xl text-on-surface-variant">
            Dedicated ICT tools for each industry. Choose a vessel to see how it navigates operational challenges.
          </p>
        </div>

        <HubSpokeVisualizer onSelect={onSelect} />

        {/* Mobile / tablet / until xl: full product grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:hidden">
          {Object.values(INDUSTRIES).map((ind) => (
            <IndustryCard key={ind.id} industry={ind} onSelect={onSelect} />
          ))}
        </div>

        {/* xl+: remaining products not in the hub */}
        <div className="mt-10 hidden grid-cols-2 gap-5 xl:grid xl:grid-cols-4">
          {Object.values(INDUSTRIES)
            .filter((ind) => !HUB_FEATURED.includes(ind.id))
            .map((ind) => (
              <IndustryCard key={ind.id} industry={ind} onSelect={onSelect} />
            ))}
        </div>
      </div>
    </section>
  );
};

const TrustedBySection = () => {
  return (
    <section className="border-y border-glass-border bg-surface-low/40 py-12">
      <div className="mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-widest text-on-surface-variant">
          Trusted by Crews Across Nigeria
        </p>
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENTS.map((client) => (
            <div key={client.name} className="glass-card flex flex-col items-center rounded-xl p-4 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-high text-lg font-bold text-on-surface">
                {client.name.charAt(0)}
              </div>
              <p className="text-sm font-semibold text-on-surface">{client.name}</p>
              <p className="mt-1 text-xs text-on-surface-variant">Sailing with {client.product}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HubView: React.FC<HubViewProps> = ({ onSelect }) => {
  return (
    <>
      <IndustryGrid onSelect={onSelect} />
      <TrustedBySection />
    </>
  );
};
