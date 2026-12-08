'use client';

import { useState } from 'react';

const CAPABILITIES = [
  {
    title: 'Software Engineering',
    summary: 'Web applications, mobile applications, enterprise platforms and bespoke systems.',
    detail:
      'From product MVPs to multi-tenant platforms — we design, build and ship production software with clear architecture and maintainable delivery.',
  },
  {
    title: 'Healthcare Technology',
    summary: 'Clinical management, diagnostics, interoperability and digital healthcare.',
    detail:
      'Helty and its family products are engineered around real clinical and laboratory operations — not generic CRM templates.',
  },
  {
    title: 'Business Automation',
    summary: 'Workflow automation, ERP, POS, inventory and operational systems.',
    detail:
      'We connect the messy middle of operations so teams spend less time reconciling spreadsheets and more time serving customers.',
  },
  {
    title: 'Artificial Intelligence',
    summary: 'Intelligent assistants, document processing, analytics and AI-enabled workflows.',
    detail:
      'Practical AI layered onto operational systems — assistants, extraction and decision support where it creates measurable value.',
  },
  {
    title: 'Cloud & Infrastructure',
    summary: 'Deployment, hosting, infrastructure management, databases and integrations.',
    detail:
      'Reliable environments, integrations and monitoring so your platforms stay available as you scale.',
  },
  {
    title: 'Digital Transformation',
    summary: 'Helping organisations redesign and modernise how they operate.',
    detail:
      'Technology only works when process and people move with it. We help you redesign the journey, then engineer the vessel.',
  },
] as const;

export function Capabilities() {
  const [open, setOpen] = useState<string | null>(CAPABILITIES[0].title);

  return (
    <section id="engineering" className="band-ice px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          Technology is not the destination. What it enables is.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
          Vessel is not simply a reseller of software. We engineer solutions.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {CAPABILITIES.map((item) => {
            const isOpen = open === item.title;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setOpen(isOpen ? null : item.title)}
                className="rounded-2xl border border-glass-border bg-surface/70 p-6 text-left transition-colors hover:border-surface-tint"
                aria-expanded={isOpen}
              >
                <h3 className="font-display text-xl font-semibold text-on-surface">{item.title}</h3>
                <p className="mt-2 text-sm text-on-surface-variant">{item.summary}</p>
                {isOpen && (
                  <p className="mt-4 text-sm text-on-surface">{item.detail}</p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
