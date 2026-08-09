import React from 'react';
import Link from 'next/link';
import { ChevronLeft, Shield } from 'lucide-react';
import { INDUSTRIES } from '../constants';
import { IndustryType } from '@/types';
import { SectionBadge, MockWindow } from '../UIComponents';
import { DemoContainer } from '../Demos';

interface IndustryViewProps {
  industryId: IndustryType;
  onBack: () => void;
}

const IndustryHero = ({
  config,
  onBack,
}: {
  config: (typeof INDUSTRIES)[keyof typeof INDUSTRIES];
  onBack: () => void;
}) => {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      <div className={`absolute inset-0 bg-linear-to-br ${config.colors.gradientFrom} ${config.colors.gradientTo} opacity-20`} />
      <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-60" />

      <div className="relative mx-auto grid max-w-container-max items-center gap-12 px-5 md:px-12 lg:grid-cols-2 xl:px-20">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mt-2 flex items-center text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back to Fleet
          </button>
          <SectionBadge className={`mt-4 border border-glass-border ${config.colors.badge}`}>
            {config.productName} — for {config.name}
          </SectionBadge>
          <h1 className="mt-6 mb-6 font-display text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl md:text-6xl">
            {config.tagline}
          </h1>
          <p className="mb-8 max-w-lg text-lg leading-relaxed text-on-surface-variant">{config.description}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={`/request-demo?product=${config.slug}`}
              className="btn-primary-bloom inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold"
            >
              Request Passage on {config.productName}
            </Link>
            <div className="flex items-center gap-2 px-4 py-3 text-sm text-on-surface-variant">
              <Shield className="h-4 w-4 text-surface-tint" /> Enterprise Secure
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
          <div className={`absolute -inset-4 rounded-full opacity-30 blur-2xl ${config.colors.primary}`} />
          <MockWindow
            title={`${config.productName} Dashboard`}
            appDomain={config.appDomain}
            className="relative z-10"
          >
            <div className="grid h-full grid-cols-1 gap-4">
              <div className="mb-2 grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex h-20 flex-col justify-between rounded-lg border border-glass-border bg-surface-low p-3"
                  >
                    <div className="h-2 w-8 rounded bg-surface-high" />
                    <div className="h-4 w-16 rounded bg-surface-highest" />
                  </div>
                ))}
              </div>
              <div className="min-h-[250px] flex-1 overflow-hidden rounded-lg border border-glass-border">
                <DemoContainer type={config.id} />
              </div>
            </div>
          </MockWindow>
        </div>
      </div>
    </section>
  );
};

const FeaturesGrid = ({ config }: { config: (typeof INDUSTRIES)[keyof typeof INDUSTRIES] }) => {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <div className="mb-12 max-w-2xl md:mb-16">
          <h2 className="mb-4 font-display text-3xl font-bold text-on-surface">
            Engineered for {config.name} Waters
          </h2>
          <p className="text-on-surface-variant">
            {config.productName} is custom-built to steer through the unique currents of the{' '}
            {config.name.toLowerCase()} industry.
          </p>
        </div>

        <div className="grid auto-rows-[minmax(200px,auto)] grid-cols-1 gap-5 md:grid-cols-3">
          <div className="glass-card group relative overflow-hidden rounded-2xl p-8 md:col-span-2">
            <div className={`mb-4 inline-flex rounded-lg p-3 ${config.colors.secondary} ${config.colors.text}`}>
              {React.createElement(config.features[0].icon, { size: 24 })}
            </div>
            <h3 className="mb-2 font-display text-xl font-bold text-on-surface">{config.features[0].title}</h3>
            <p className="text-on-surface-variant">{config.features[0].description}</p>
          </div>

          <div className="glass-card group relative overflow-hidden rounded-2xl p-8">
            <div className={`mb-4 inline-flex rounded-lg p-3 ${config.colors.secondary} ${config.colors.text}`}>
              {React.createElement(config.features[1].icon, { size: 24 })}
            </div>
            <h3 className="mb-2 font-display text-xl font-bold text-on-surface">{config.features[1].title}</h3>
            <p className="text-on-surface-variant">{config.features[1].description}</p>
          </div>

          <div className="glass-card group relative overflow-hidden rounded-2xl p-8">
            <div className={`mb-4 inline-flex rounded-lg p-3 ${config.colors.secondary} ${config.colors.text}`}>
              {React.createElement(config.features[2].icon, { size: 24 })}
            </div>
            <h3 className="mb-2 font-display text-xl font-bold text-on-surface">{config.features[2].title}</h3>
            <p className="text-on-surface-variant">{config.features[2].description}</p>
          </div>

          <div className="glass-card relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border-surface-tint/20 p-8 sm:flex-row sm:items-center md:col-span-2">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent-cyan/10 blur-3xl" />
            <div className="relative z-10">
              <h3 className="mb-2 font-display text-xl font-bold text-on-surface">
                Ready to take the helm of {config.productName}?
              </h3>
              <p className="text-on-surface-variant">Get a custom demo to guide your crew.</p>
            </div>
            <Link
              href={`/request-demo?product=${config.slug}`}
              className="btn-primary-bloom relative z-10 inline-flex min-h-11 items-center rounded-full px-6 py-2 text-sm font-bold"
            >
              All Aboard
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const IndustryView: React.FC<IndustryViewProps> = ({ industryId, onBack }) => {
  const config = INDUSTRIES[industryId];

  return (
    <>
      <IndustryHero config={config} onBack={onBack} />
      <FeaturesGrid config={config} />
    </>
  );
};
