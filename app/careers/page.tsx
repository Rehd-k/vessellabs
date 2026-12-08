'use client';

import React from 'react';
import Link from 'next/link';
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
  const applyHref = `/contact?subject=${encodeURIComponent(`Application: ${job.title}`)}`;

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="mb-1 font-display text-xl font-bold text-on-surface">{job.title}</h3>
          <p className="text-sm text-on-surface-variant">{job.department}</p>
        </div>
        <Briefcase className="h-5 w-5 text-surface-tint" />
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

      <p className="mb-4 text-sm text-on-surface-variant">{job.description}</p>

      <Link
        href={applyHref}
        className="btn-primary-bloom flex min-h-11 w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold"
      >
        Apply
      </Link>
    </div>
  );
};

export default function CareersPage() {
  const jobs: JobListing[] = [
    {
      id: 1,
      title: 'Senior Product Engineer',
      department: 'Engineering',
      location: 'Uyo, Akwa Ibom State, Nigeria',
      type: 'Full-time',
      description: 'Lead the development of our core platform and mentor junior engineers.',
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      location: 'Uyo, Akwa Ibom State, Nigeria',
      type: 'Full-time',
      description: 'Shape product strategy across the Vessel fleet.',
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      description: 'Create clear, accessible interfaces for operators in the field.',
    },
    {
      id: 4,
      title: 'Sales Executive',
      department: 'Sales',
      location: 'Uyo, Akwa Ibom State, Nigeria',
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
      location: 'Uyo, Akwa Ibom State, Nigeria',
      type: 'Full-time',
      description: 'Help customers achieve their goals and get value from Vessel products.',
    },
  ];

  const benefits = [
    { icon: Heart, title: 'Health & wellness', description: 'Comprehensive health insurance and wellness program' },
    { icon: Zap, title: 'Professional growth', description: 'Learning budget and career development' },
    { icon: Star, title: 'Flexible work', description: 'Remote-friendly culture with flexible hours' },
    { icon: Users, title: 'Collaborative team', description: 'Work with colleagues across Nigeria and beyond' },
  ];

  return (
    <SecondaryPageShell>
      <section className="px-5 pt-8 pb-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-display text-4xl font-bold text-primary sm:text-5xl md:text-6xl">Careers</h1>
          <p className="text-xl text-on-surface-variant">Help us build ICT solutions for Nigerian businesses</p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">Why join us?</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="glass-card mx-auto max-w-3xl rounded-2xl p-8 md:p-12">
          <h2 className="mb-6 font-display text-3xl font-bold text-on-surface">Our culture</h2>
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
          <h2 className="mb-12 text-center font-display text-3xl font-bold text-primary md:text-4xl">Open roles</h2>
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
            Don&apos;t see a matching role?
          </h2>
          <p className="mb-8 text-xl text-on-surface-variant">
            Send us your CV. We&apos;re always looking for talented people to join the team.
          </p>
          <a
            href="mailto:careers@jointhevessel.com"
            className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-8 py-3 font-semibold"
          >
            Email careers
          </a>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
