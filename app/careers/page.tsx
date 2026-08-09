'use client';

import React, { useState } from 'react';
import { Briefcase, MapPin, Users, Zap, Heart, Star } from 'lucide-react';
import { SecondaryPageShell } from '../component/SecondaryPageShell';

interface JobListing {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

const BenefitCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) => (
  <div className="glass-card rounded-xl p-6">
    <Icon className="mb-4 h-6 w-6 text-surface-tint" />
    <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{title}</h3>
    <p className="text-sm text-on-surface-variant">{description}</p>
  </div>
);

const JobCard = ({ job }: { job: JobListing }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="glass-card group cursor-pointer rounded-xl p-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="mb-1 font-display text-xl font-bold text-on-surface transition-colors group-hover:text-primary">
            {job.title}
          </h3>
          <p className="text-sm text-on-surface-variant">{job.department}</p>
        </div>
        <Briefcase
          className={`h-5 w-5 text-surface-tint transition-opacity ${hovered ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      <div className="mb-6 space-y-2">
        <div className="flex items-center gap-2 text-on-surface-variant">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="inline-block rounded-full border border-surface-tint/30 bg-surface-tint/10 px-3 py-1 text-xs font-medium text-surface-tint">
          {job.type}
        </div>
      </div>

      <p className="mb-4 text-sm text-on-surface-variant line-clamp-2 group-hover:line-clamp-none">{job.description}</p>

      <button
        type="button"
        className="w-full rounded-full border border-surface-tint/30 py-2.5 px-4 font-semibold text-surface-tint transition-all group-hover:border-transparent group-hover:bg-primary group-hover:text-on-primary"
      >
        View Details
      </button>
    </div>
  );
};

export default function CareersPage() {
  const jobs: JobListing[] = [
    {
      id: 1,
      title: 'Senior Product Engineer',
      department: 'Engineering',
      location: 'Lekki, Lagos, Nigeria',
      type: 'Full-time',
      description: 'Lead the development of our core platform and mentor junior engineers.',
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      location: 'New York, NY',
      type: 'Full-time',
      description: 'Shape the future of Vessel Studio by owning product strategy.',
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      description: 'Create beautiful and intuitive interfaces for millions of users.',
    },
    {
      id: 4,
      title: 'Sales Executive',
      department: 'Sales',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Build relationships and close deals with enterprise clients.',
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      description: 'Manage and scale our cloud infrastructure to support growth.',
    },
    {
      id: 6,
      title: 'Customer Success Manager',
      department: 'Customer Success',
      location: 'Austin, TX',
      type: 'Full-time',
      description: 'Ensure our customers achieve their goals and maximize ROI.',
    },
  ];

  const benefits = [
    { icon: Heart, title: 'Health & Wellness', description: 'Comprehensive health insurance and wellness program' },
    { icon: Zap, title: 'Professional Growth', description: 'Unlimited learning budget and career development' },
    { icon: Star, title: 'Flexible Work', description: 'Remote-first culture with flexible shifts on deck' },
    { icon: Users, title: 'Brilliant Mates', description: 'Work with brilliant mates from around the world' },
  ];

  return (
    <SecondaryPageShell>
      <section className="px-5 pb-16 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">Join Our Crew</h1>
          <p className="text-xl text-on-surface-variant">Help us steer the future of ICT solutions</p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">
            Why Join the Vessel Crew?
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="glass-card mx-auto max-w-3xl rounded-2xl p-8 md:p-12">
          <h2 className="mb-6 font-display text-3xl font-bold text-on-surface">Our Culture</h2>
          <p className="mb-4 text-on-surface-variant">
            At Vessel Studio, we believe that great products come from great people. We foster a culture of innovation,
            collaboration, and continuous learning. Our team members are encouraged to take ownership, share ideas, and
            grow both professionally and personally.
          </p>
          <p className="text-on-surface-variant">
            We&apos;re committed to building a diverse and inclusive workplace where everyone can thrive and make an
            impact.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">Open Berths</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="glass-card mx-auto max-w-3xl rounded-3xl px-6 py-12 text-center">
          <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">
            No berths matching your skills?
          </h2>
          <p className="mb-8 text-xl text-on-surface-variant">
            Drop your anchor in our inbox by sending us your CV. We&apos;re always looking for talented mates to join
            the voyage.
          </p>
          <a
            href="mailto:careers@jointhevessel.com"
            className="btn-primary-bloom inline-flex rounded-full px-8 py-3 font-semibold"
          >
            Drop Anchor in Our Inbox
          </a>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
