'use client';

import React from 'react';
import { IndustryDemoConfig, DemoAdvantage } from '@/types';
import { DemoForm } from './DemoForm';
import { ChevronLeft, Play } from 'lucide-react';

interface IndustryDemoPageProps {
  config: IndustryDemoConfig;
  onBack: () => void;
}

const AdvantageCard = ({ advantage, color }: { advantage: DemoAdvantage; color: string }) => {
  const Icon = advantage.icon as React.ComponentType<{ className?: string }>;
  return (
    <div className="glass-card rounded-xl p-6">
      <div className={`mb-4 inline-flex rounded-lg p-3 ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 font-display font-bold text-on-surface">{advantage.title}</h3>
      <p className="text-sm text-on-surface-variant">{advantage.description}</p>
    </div>
  );
};

const MediaCard = ({
  media,
  industryColor,
}: {
  media: { type: string; caption: string; alt: string };
  industryColor: string;
}) => {
  const [isPlaying, setIsPlaying] = React.useState(false);

  if (media.type === 'video') {
    return (
      <div className="group relative aspect-video overflow-hidden rounded-xl bg-surface-lowest">
        <div className="absolute inset-0 flex items-center justify-center bg-surface-high">
          <button
            type="button"
            aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
            onClick={() => setIsPlaying(!isPlaying)}
            className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full transition-transform group-hover:scale-110 ${industryColor}`}
          >
            <Play className="ml-1 h-7 w-7 text-white" />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4">
          <p className="text-sm font-medium text-white">{media.caption}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card flex aspect-video flex-col overflow-hidden rounded-xl">
      <div className="flex flex-1 items-center justify-center bg-surface-low">
        <div className="text-center">
          <p className="mb-2 text-4xl text-on-surface-variant">Screenshot</p>
          <p className="text-sm text-on-surface-variant">{media.alt}</p>
        </div>
      </div>
      <div className="border-t border-glass-border p-4">
        <p className="text-sm font-medium text-on-surface">{media.caption}</p>
      </div>
    </div>
  );
};

export const IndustryDemoPage: React.FC<IndustryDemoPageProps> = ({ config, onBack }) => {
  return (
    <div className="band-sequence w-full">
      <section className="relative overflow-hidden px-5 py-16 md:px-12 md:py-24 xl:px-20">
        <div
          className={`absolute inset-0 bg-linear-to-br ${config.colors.gradientFrom} ${config.colors.gradientTo} opacity-20`}
        />
        <div className="pointer-events-none absolute inset-0 mesh-gradient opacity-50" />

        <div className="relative mx-auto max-w-container-max">
          <button
            type="button"
            onClick={onBack}
            className="mb-8 flex min-h-11 items-center text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back to products
          </button>

          <div className="max-w-3xl">
            <div
              className={`mb-6 inline-flex rounded-full border border-glass-border px-4 py-2 ${config.colors.badge}`}
            >
              {config.productName} — for {config.name}
            </div>
            <h1 className="mb-6 font-display text-4xl font-bold text-on-surface md:text-5xl">{config.tagline}</h1>
            <p className="text-xl leading-relaxed text-on-surface-variant">{config.description}</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12">
            <h2 className="mb-4 font-display text-3xl font-bold text-primary md:text-4xl">
              Why {config.productName}?
            </h2>
            <p className="text-lg text-on-surface-variant">
              Purpose-built advantages for the {config.name.toLowerCase()} industry
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {config.advantages.map((advantage, index) => (
              <AdvantageCard
                key={index}
                advantage={advantage}
                color={`${config.colors.secondary} ${config.colors.text}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-glass-border bg-surface-low/30 px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <h2 className="mb-12 font-display text-3xl font-bold text-primary md:text-4xl">Core Capabilities</h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {config.features.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div key={index} className="glass-card rounded-xl p-8">
                  <div
                    className={`mb-4 inline-flex rounded-lg p-3 ${config.colors.secondary} ${config.colors.text}`}
                  >
                    <FeatureIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold text-on-surface">{feature.title}</h3>
                  <p className="text-on-surface-variant">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {config.media && config.media.length > 0 && (
        <section className="px-5 py-16 md:px-12 xl:px-20">
          <div className="mx-auto max-w-container-max">
            <h2 className="mb-12 font-display text-3xl font-bold text-primary md:text-4xl">See It In Action</h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {config.media.map((media, index) => (
                <MediaCard key={index} media={media} industryColor={config.colors.primary} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-primary md:text-4xl">
              Request a {config.productName} demo
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-on-surface-variant">
              Share your details and we&apos;ll contact you within 24 hours to schedule a walkthrough.
            </p>
          </div>

          <div className="flex justify-center">
            <DemoForm industry={config.id} />
          </div>
        </div>
      </section>
    </div>
  );
};
