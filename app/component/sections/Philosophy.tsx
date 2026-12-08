'use client';

import { motion, useReducedMotion } from 'framer-motion';

const STEPS = [
  {
    id: '01',
    title: 'Navigate',
    body: 'Understand where you are, identify opportunities and chart a smarter course.',
  },
  {
    id: '02',
    title: 'Engineer',
    body: 'Build the technology, infrastructure and systems required to get there.',
  },
  {
    id: '03',
    title: 'Arrive',
    body: 'Transform ideas into working solutions that deliver measurable value.',
  },
] as const;

export function Philosophy() {
  const reduce = useReducedMotion();

  return (
    <section id="philosophy" className="band-ice px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          The world is moving. Your business should be moving with it.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
          Technology should do more than digitise existing processes. It should create possibilities
          that were previously out of reach. At Vessel, we engineer the systems, platforms and
          digital experiences that help organisations operate smarter, serve better and grow further.
        </p>

        <div className="relative mt-16">
          <svg
            className="pointer-events-none absolute top-8 left-0 hidden h-2 w-full text-surface-tint md:block"
            viewBox="0 0 1000 8"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M40 4 H960"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={reduce ? undefined : { pathLength: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
          </svg>

          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.12, duration: 0.45 }}
                className="relative pt-4"
              >
                <span className="absolute top-0 left-0 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-surface-tint md:block" />
                <p className="font-mono text-xs text-surface-tint">{step.id}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-on-surface">
                  {step.title}
                </h3>
                <p className="mt-3 text-on-surface-variant">{step.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
