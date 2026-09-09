'use client';

import { ViewState, IndustryType } from '@/types';
import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Navbar } from './component/Navbar';
import { HeroSection } from './component/sections/HeroSection';
import { HubView } from './component/sections/HubView';
import { IndustryView } from './component/sections/IndustryView';
import { EcosystemSection } from './component/sections/EcosystemSection';
import { AutomationSection } from './component/sections/AutomationSection';
import { ROISection } from './component/sections/ROISection';
import { InfrastructureSection } from './component/sections/InfrastructureSection';
import { CTASection } from './component/sections/CTASection';
import { Footer } from './component/sections/Footer';
import { INDUSTRIES, getIndustryBySlug } from './component/constants';

function scrollToProducts() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('products')?.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start',
  });
}

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productSlug = searchParams.get('product');
  const industryId = productSlug ? getIndustryBySlug(productSlug) : undefined;
  const view: ViewState = industryId ?? 'HUB';
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (industryId) {
      scrollToProducts();
    }
  }, [industryId]);

  const handleIndustrySelect = (id: IndustryType) => {
    const slug = INDUSTRIES[id].slug;
    setIsTransitioning(true);
    window.setTimeout(() => {
      router.push(`/?product=${slug}`, { scroll: false });
      setIsTransitioning(false);
    }, 180);
  };

  const handleBackToHub = () => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      router.push('/', { scroll: false });
      setIsTransitioning(false);
      scrollToProducts();
    }, 180);
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden mesh-gradient">
      <Navbar currentView={view} onBack={handleBackToHub} />

      <main id="main-content" className="grow">
        <HeroSection />

        <section className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          {view === 'HUB' ? (
            <HubView onSelect={handleIndustrySelect} />
          ) : (
            <IndustryView industryId={view} onBack={handleBackToHub} />
          )}
        </section>

        <EcosystemSection />
        <AutomationSection />
        <ROISection />
        <InfrastructureSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-on-surface-variant">Loading...</div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
