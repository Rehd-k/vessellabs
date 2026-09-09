'use client';

import React from 'react';
import { Handshake, TrendingUp, Globe, Award, Zap, Users } from 'lucide-react';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';

interface PartnerType {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  benefits: string[];
}

const PartnerCard = ({ partner }: { partner: PartnerType }) => (
  <div className="glass-card rounded-xl p-8">
    <partner.icon className="mb-4 h-8 w-8 text-surface-tint" />
    <h3 className="mb-2 font-display text-2xl font-bold text-on-surface">{partner.title}</h3>
    <p className="mb-6 text-on-surface-variant">{partner.description}</p>
    <ul className="space-y-2">
      {partner.benefits.map((benefit, idx) => (
        <li key={idx} className="flex items-center gap-2 text-sm text-on-surface-variant">
          <span className="h-1.5 w-1.5 rounded-full bg-surface-tint" />
          {benefit}
        </li>
      ))}
    </ul>
  </div>
);

const PartnerLogo = ({ name }: { name: string }) => (
  <div className="glass-card group flex min-h-24 items-center justify-center rounded-xl p-6">
    <span className="text-center font-semibold text-on-surface-variant transition-colors group-hover:text-surface-tint">
      {name}
    </span>
  </div>
);

const BenefitHighlight = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) => (
  <div className="flex gap-4">
    <div className="shrink-0">
      <Icon className="h-6 w-6 text-surface-tint" />
    </div>
    <div>
      <h4 className="mb-1 font-semibold text-on-surface">{title}</h4>
      <p className="text-sm text-on-surface-variant">{description}</p>
    </div>
  </div>
);

export default function PartnersPage() {
  const partnerTypes: PartnerType[] = [
    {
      icon: Globe,
      title: 'Technology Partners',
      description: 'Integrate with leading cloud and software platforms',
      benefits: ['API Integration Support', 'Co-marketing Opportunities', 'Revenue Sharing Model', 'Technical Support'],
    },
    {
      icon: Users,
      title: 'Implementation Partners',
      description: 'Help customers implement and optimize Vessel Studio',
      benefits: ['Training & Certification', 'Deal Registration Program', 'Partner Portal Access', 'Sales Resources'],
    },
    {
      icon: TrendingUp,
      title: 'Reseller Partners',
      description: 'Resell Vessel Studio to your customer base',
      benefits: ['Competitive Margins', 'Marketing Support', 'Lead Generation', 'Account Management'],
    },
    {
      icon: Award,
      title: 'Strategic Partners',
      description: 'Joint ventures and long-term partnerships',
      benefits: ['Custom Solutions', 'Exclusive Territories', 'Co-development', 'Strategic Planning'],
    },
  ];

  const partnerCompanies = [
    'AWS',
    'Microsoft Azure',
    'Google Cloud',
    'Salesforce',
    'HubSpot',
    'Stripe',
    'Zapier',
    'Slack',
    'Datadog',
    'PagerDuty',
    'Okta',
    'Twilio',
  ];

  return (
    <SecondaryPageShell>
      <section className="px-5 pb-16 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
            Partnership Opportunities
          </h1>
          <p className="text-lg text-on-surface-variant sm:text-xl">
            Grow your business by partnering with Vessel Studio
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Partner Programs
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {partnerTypes.map((partner) => (
              <PartnerCard key={partner.title} partner={partner} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Why Partner With Us?
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <BenefitHighlight
              icon={TrendingUp}
              title="Revenue Growth"
              description="Expand your service offerings and increase revenue streams"
            />
            <BenefitHighlight
              icon={Zap}
              title="Quick Integration"
              description="Easy integration with comprehensive technical support"
            />
            <BenefitHighlight
              icon={Handshake}
              title="Strategic Support"
              description="Dedicated partner managers for your success"
            />
            <BenefitHighlight
              icon={Users}
              title="Community"
              description="Access to an active partner community and events"
            />
            <BenefitHighlight
              icon={Award}
              title="Recognition"
              description="Get recognized and promoted through our channels"
            />
            <BenefitHighlight
              icon={Globe}
              title="Global Reach"
              description="Expand to new markets with our global presence"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-glass-border bg-surface-low/30 px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Our Partner Ecosystem
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {partnerCompanies.map((company) => (
              <PartnerLogo key={company} name={company} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            How It Works
          </h2>
          <div className="space-y-5">
            {[
              {
                step: '01',
                title: 'Apply',
                description: 'Submit your partnership application through our partner portal',
              },
              {
                step: '02',
                title: 'Review',
                description: 'Our team evaluates your application and conducts initial discussions',
              },
              {
                step: '03',
                title: 'Onboard',
                description: 'Get set up with training, resources, and dedicated support',
              },
              {
                step: '04',
                title: 'Grow',
                description: 'Start generating revenue and growing together with Vessel Studio',
              },
            ].map((item) => (
              <div key={item.step} className="glass-card flex gap-6 rounded-xl p-6">
                <div className="shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-glass-border bg-surface-low">
                    <span className="text-lg font-bold text-surface-tint">{item.step}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{item.title}</h3>
                  <p className="text-on-surface-variant">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="glass-card mx-auto max-w-3xl rounded-3xl px-6 py-12 text-center">
          <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">Ready to Partner?</h2>
          <p className="mb-8 text-xl text-on-surface-variant">
            Let&apos;s discuss how we can work together to create mutual success.
          </p>
          <Link
            href="/contact?subject=Partnership%20inquiry"
            className="btn-primary-bloom inline-flex rounded-full px-8 py-3 font-semibold"
          >
            Apply for partnership
          </Link>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
