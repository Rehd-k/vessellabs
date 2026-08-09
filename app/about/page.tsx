'use client';

import React from 'react';
import { Zap, Users, Globe, Lightbulb, MapPin } from 'lucide-react';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';
import { PRODUCT_LIST } from '../component/constants';

const CREW = [
  {
    name: 'Ikenna Kelvin',
    rank: 'Captain',
    tagline: 'Charts the course for every voyage.',
    initials: 'IK',
  },
  {
    name: 'Obi Priest',
    rank: 'First Mate',
    tagline: 'Keeps the voyage steady and on course.',
    initials: 'OP',
  },
];

const DECK_RANKS = ['Navigator', 'Quartermaster', 'Boatswain', 'Lookout', 'Helmsman'];

export default function AboutPage() {
  return (
    <SecondaryPageShell>
      <section className="px-5 pb-16 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-surface-tint">Vessel Studio</p>
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
            About the Vessel
          </h1>
          <p className="mx-auto mb-4 max-w-2xl text-lg text-on-surface-variant sm:text-xl">
            A Nigerian ICT firm delivering solutions that help industries navigate systems, integration, and
            purpose-built tools.
          </p>
          <p className="flex items-center justify-center gap-2 text-on-surface-variant">
            <MapPin className="h-4 w-4" /> Lekki, Lagos, Nigeria
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: Lightbulb,
              title: 'Custom Fleets',
              body: "We don't build one ship for everything. Each ICT solution is engineered for its own waters.",
            },
            {
              icon: Users,
              title: 'Co-Captains',
              body: 'Our crew and clients across Nigeria are at the heart of our voyage.',
            },
            {
              icon: Globe,
              title: 'Lagos Docked',
              body: 'Engineered in Lagos with a deep understanding of local business currents.',
            },
          ].map((item) => (
            <div key={item.title} className="glass-card rounded-xl p-8">
              <item.icon className="mb-4 h-8 w-8 text-surface-tint" />
              <h3 className="mb-3 font-display text-2xl font-bold text-on-surface">{item.title}</h3>
              <p className="text-on-surface-variant">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-display text-3xl font-bold text-primary md:text-4xl">Meet the Crew</h2>
            <p className="mx-auto max-w-2xl text-on-surface-variant">
              The hands on the helm — more deckhands still below.
            </p>
          </div>

          <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {CREW.map((member) => (
              <div key={member.name} className="glass-card flex flex-col items-center rounded-2xl p-8 text-center">
                <div className="relative mb-6">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-glass-border bg-surface-high text-3xl font-bold text-surface-tint">
                    {member.initials}
                  </div>
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-glass-border bg-surface-lowest px-2 py-0.5 text-[10px] uppercase tracking-wider text-on-surface-variant">
                    Photo coming soon
                  </span>
                </div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-surface-tint">{member.rank}</p>
                <h3 className="mb-2 font-display text-2xl font-bold text-on-surface">{member.name}</h3>
                <p className="mb-6 text-sm text-on-surface-variant">{member.tagline}</p>
                <p className="text-xs italic text-on-surface-variant">Social links coming soon</p>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-2xl border-dashed p-8 text-center">
            <h3 className="mb-3 font-display text-xl font-bold text-on-surface">And the rest of the crew…</h3>
            <p className="mx-auto mb-6 max-w-lg text-sm text-on-surface-variant">
              Navigators, quartermasters, and lookouts keep the voyage moving. Faces, photos, and socials — coming soon.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {DECK_RANKS.map((rank) => (
                <span
                  key={rank}
                  className="rounded-full border border-glass-border bg-surface-low px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-on-surface-variant"
                >
                  {rank}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-glass-border bg-surface-low/30 px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center font-display text-3xl font-bold text-primary md:text-4xl">Our Fleet</h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-on-surface-variant">
            Part of our ICT voyage — each tool in the fleet is its own dedicated ship, built for a specific industry.
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {PRODUCT_LIST.map((p) => (
              <Link
                key={p.slug}
                href={`/request-demo?product=${p.slug}`}
                className="glass-card rounded-xl p-4 text-center"
              >
                <p className="text-sm font-bold text-on-surface">{p.productName}</p>
                <p className="mt-1 text-xs text-on-surface-variant">{p.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">By The Numbers</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { icon: Zap, value: '10', label: 'Ships in the Fleet' },
              { icon: Users, value: 'Healthcare', label: 'Trusted by Ibom Multi Specialty Hospital' },
              { icon: Globe, value: 'Lagos', label: 'Harbor — Nigeria' },
            ].map((stat) => (
              <div key={stat.label} className="glass-card rounded-xl p-6 text-center">
                <stat.icon className="mx-auto mb-3 h-8 w-8 text-surface-tint" />
                <p className="mb-1 font-display text-3xl font-bold text-on-surface">{stat.value}</p>
                <p className="text-sm text-on-surface-variant">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">Our Journey</h2>
          <div className="space-y-8">
            {[
              {
                year: '2020',
                title: 'Setting Sail',
                desc: 'Vessel Studio begins with a mission to deliver ICT solutions for Nigerian businesses.',
              },
              {
                year: '2021',
                title: 'First Ships Launched',
                desc: 'Helty launches for healthcare, followed by tools for hospitality and retail.',
              },
              {
                year: '2023',
                title: 'Expanding the Fleet',
                desc: 'Grew to 10 industry products serving businesses across Nigeria.',
              },
              {
                year: '2025',
                title: 'The Vessel Hub',
                desc: 'Unifying our ICT offerings under the Vessel banner.',
              },
            ].map((milestone) => (
              <div
                key={milestone.year}
                className="group relative border-l-2 border-surface-tint/30 pb-8 pl-8 transition-colors hover:border-surface-tint"
              >
                <div className="absolute -left-2.5 top-0 h-5 w-5 rounded-full border-4 border-background bg-surface-tint" />
                <div className="glass-card rounded-xl p-6">
                  <p className="mb-2 font-semibold text-surface-tint">{milestone.year}</p>
                  <h3 className="mb-2 font-display text-xl font-bold text-on-surface">{milestone.title}</h3>
                  <p className="text-on-surface-variant">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="glass-card mx-auto max-w-3xl rounded-3xl px-6 py-12 text-center">
          <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">Ready to set sail with us?</h2>
          <p className="mb-8 text-lg text-on-surface-variant">See the Vessel built for your industry&apos;s waters.</p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/careers" className="btn-primary-bloom rounded-full px-8 py-3 font-semibold">
              Join the Crew
            </Link>
            <Link
              href="/request-demo"
              className="rounded-full border border-glass-border-hover bg-glass px-8 py-3 font-semibold text-on-surface transition-all hover:bg-glass-hover"
            >
              Request Passage
            </Link>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
