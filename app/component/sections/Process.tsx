'use client';

import { motion, useReducedMotion } from 'framer-motion';

const STEPS = [
  {
    title: 'Discovery',
    phrase: 'Find your bearings.',
    body: 'We understand your organisation, its challenges and where you want to go.',
  },
  {
    title: 'Strategy',
    phrase: 'Chart the course.',
    body: 'We define the solution, architecture, scope and delivery plan.',
  },
  {
    title: 'Engineering',
    phrase: 'Build the vessel.',
    body: 'We design, develop, test and integrate the technology.',
  },
  {
    title: 'Deployment',
    phrase: 'Hoist the sails.',
    body: 'We implement the solution, train your team and bring the platform into operation.',
  },
  {
    title: 'Evolution',
    phrase: 'Go beyond the horizon.',
    body: 'We maintain, optimise and evolve your technology as your business grows.',
  },
] as const;

export function Process() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="band-ocean px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          Every great vessel is engineered before it sails.
        </h2>

        <div className="relative mt-14">
          <svg
            className="pointer-events-none absolute top-5 left-0 hidden h-2 w-full text-surface-tint lg:block"
            viewBox="0 0 1200 8"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M20 4 H1180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={reduce ? undefined : { pathLength: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>

          <ol className="grid gap-8 lg:grid-cols-5">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative">
                <span className="mb-4 flex h-3 w-3 rounded-full bg-surface-tint" />
                <p className="font-mono text-xs text-surface-tint">0{index + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-on-surface">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-on-surface">{step.phrase}</p>
                <p className="mt-3 text-sm text-on-surface-variant">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
