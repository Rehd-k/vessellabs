import React from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../constants';
import { IndustryType } from '@/types';
import { BrandLogo } from '../BrandLogo';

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
  const accent = industry.colors.text;

  return (
    <button
      type="button"
      onClick={() => onSelect(industry.id)}
      className={`glass-card glass-card-interactive group flex h-full w-full cursor-pointer flex-col rounded-xl text-left ${glow} ${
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
        <p className={`font-semibold ${accent} ${compact ? 'text-xs' : 'text-sm'}`}>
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
            <div className="glass-card relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-surface-tint/30 shadow-[0_18px_40px_-24px_rgba(7,23,37,0.45)]">
            <BrandLogo
              variant="mark"
              tone="dark"
              size={40}
              className="h-10 w-10"
              alt="Vessel hub"
            />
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
          <h2 className="mb-4 font-display text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
            Our Fleet
          </h2>
          <p className="mx-auto max-w-2xl text-on-surface-variant">
            Dedicated ICT tools for each industry. Choose a product to see how it addresses operational challenges.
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
        <p className="mb-8 text-center text-sm font-semibold text-on-surface-variant">
          Trusted by teams across Nigeria
        </p>
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {CLIENTS.map((client) => (
            <p key={client.name} className="text-sm font-medium text-on-surface">
              {client.name}
              <span className="mt-0.5 block text-xs font-normal text-on-surface-variant">
                {client.product}
              </span>
            </p>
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
