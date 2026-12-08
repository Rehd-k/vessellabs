'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { IndustryType } from '@/types';
import { DEMO_CONFIGS } from '@/app/component/demo/demoConstants';
import { getIndustryBySlug } from '@/app/component/constants';
import { DemoHub, IndustryDemoPage } from '@/app/component/demo';
import { Navbar } from '@/app/component/Navbar';
import { Footer } from '@/app/component/sections/Footer';

type DemoViewState = 'HUB' | IndustryType;

function RequestDemoContent() {
  const searchParams = useSearchParams();
  const productSlug = searchParams.get('product');

  const initialView: DemoViewState = productSlug
    ? (getIndustryBySlug(productSlug) ?? 'HUB')
    : 'HUB';

  const [manualView, setManualView] = useState<DemoViewState | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const view: DemoViewState = manualView ?? initialView;

  const handleSelectIndustry = (industry: IndustryType) => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      setManualView(industry);
      setIsTransitioning(false);
    }, 300);
  };

  const handleBackToHub = () => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      setManualView('HUB');
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background">
      <Navbar />

      <main id="main-content" className="grow">
        <section
          className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
        >
          {view === 'HUB' ? (
            <DemoHub onSelectIndustry={handleSelectIndustry} />
          ) : (
            <IndustryDemoPage
              config={DEMO_CONFIGS[view as IndustryType]}
              onBack={handleBackToHub}
            />
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function RequestDemoPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-on-surface-variant">
          Loading...
        </div>
      }
    >
      <RequestDemoContent />
    </Suspense>
  );
}
