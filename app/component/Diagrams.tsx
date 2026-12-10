import { PRODUCT_LIST } from './constants';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle, TrendingUp, DollarSign, Activity, ArrowRight } from 'lucide-react';

export const AppEcosystemDiagram: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string>('helty');
  const featured = PRODUCT_LIST[0];
  const tiles = PRODUCT_LIST.slice(1, 5);
  const currentProduct = PRODUCT_LIST.find((p) => p.slug === activeSlug) ?? featured;

  return (
    <div className="w-full">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="mb-2 font-display text-3xl font-bold text-primary sm:text-4xl">
            The Vessel Studio Product Portfolio
          </h2>
          <p className="max-w-xl text-on-surface-variant">
            Each product is built independently for its industry. Click a product to explore its core capabilities.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
        <button
          type="button"
          onClick={() => setActiveSlug(featured.slug)}
          className={`glass-card glass-card-interactive group relative col-span-1 flex flex-col justify-between overflow-hidden rounded-2xl p-8 text-left md:col-span-2 md:row-span-2 ${
            activeSlug === featured.slug ? 'ring-1 ring-surface-tint/40' : ''
          }`}
        >
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent-cyan/5 blur-3xl transition-all duration-700 group-hover:bg-accent-cyan/10" />
          <div className="relative z-10">
            <span className="mb-4 inline-block rounded-full bg-surface-tint/10 px-3 py-1 text-xs font-semibold text-surface-tint">
              Flagship
            </span>
            <h3 className="mb-3 font-display text-2xl font-bold text-on-surface md:text-3xl">{featured.productName}</h3>
            <p className="mb-2 text-sm font-semibold text-surface-tint">{featured.name}</p>
            <p className="mb-6 max-w-sm text-on-surface-variant">{featured.description}</p>
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${featured.colors.primary}`}>
              {React.createElement(featured.icon, { className: 'h-6 w-6' })}
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-surface-tint transition-all group-hover:gap-2">
              Explore <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </button>

        {tiles.map((product) => {
          const Icon = product.icon;
          const isActive = activeSlug === product.slug;
          return (
            <button
              key={product.slug}
              type="button"
              onClick={() => setActiveSlug(product.slug)}
              className={`glass-card glass-card-interactive flex flex-col gap-3 rounded-xl p-5 text-left ${
                isActive ? 'ring-1 ring-surface-tint/40' : ''
              }`}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-lg text-white ${product.colors.primary}`}>
                <Icon className="h-5 w-5" />
              </div>
              <h4 className="font-display text-lg font-bold text-on-surface">{product.productName}</h4>
              <p className="text-xs text-on-surface-variant line-clamp-2">{product.description}</p>
            </button>
          );
        })}
      </div>

      <div className="glass-card mt-6 min-h-20 w-full rounded-xl p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <span className="font-bold text-on-surface">{currentProduct.productName}</span>
            <span className="ml-2 text-sm text-on-surface-variant">for {currentProduct.name}</span>
            <p className="mt-2 text-sm text-on-surface-variant">
              {currentProduct.features.map((f) => f.title).join(' · ')}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {PRODUCT_LIST.length > 5 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {PRODUCT_LIST.slice(5).map((product) => {
            const Icon = product.icon;
            return (
              <button
                key={product.slug}
                type="button"
                onClick={() => setActiveSlug(product.slug)}
                className={`glass-card glass-card-interactive inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  activeSlug === product.slug ? 'ring-1 ring-surface-tint/40' : ''
                }`}
              >
                <Icon className="h-4 w-4 text-surface-tint" />
                <span className="font-medium text-on-surface">{product.productName}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const WorkflowAutomationDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const stages = [
    { label: 'Appointment', icon: Activity },
    { label: 'Vitals Check', icon: CheckCircle },
    { label: 'Treatment', icon: FileText },
    { label: 'Billing', icon: DollarSign },
  ];

  return (
    <div className="glass-card flex flex-col items-center rounded-2xl p-6 shadow-none md:p-8">
      <h3 className="mb-2 font-display text-xl font-bold text-on-surface">Product Workflow Example</h3>
      <p className="mb-8 max-w-md text-center text-sm text-on-surface-variant">
        See how Helty automates a patient visit , from appointment to billing , without manual handoffs.
      </p>

      <div className="relative flex w-full max-w-2xl items-center justify-between">
        <div className="absolute top-1/2 left-0 z-0 h-1 w-full -translate-y-1/2 bg-surface-high" />
        <motion.div
          className="absolute top-1/2 left-0 z-0 h-1 -translate-y-1/2 bg-surface-tint"
          animate={{ width: `${(step / (stages.length - 1)) * 100}%` }}
          transition={{ duration: 0.5 }}
        />

        {stages.map((stage, idx) => {
          const isActive = idx === step;
          const isPast = idx < step;
          return (
            <div key={idx} className="relative z-10 flex flex-col items-center gap-3">
              <motion.div
                className={`flex h-12 w-12 items-center justify-center rounded-full border-4 transition-colors duration-300 ${
                  isActive || isPast
                    ? 'border-surface bg-surface-tint text-on-primary'
                    : 'border-surface-high bg-surface-container text-on-surface-variant'
                }`}
                animate={{ scale: isActive ? 1.15 : 1 }}
              >
                <stage.icon size={20} />
              </motion.div>
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-on-surface' : 'text-on-surface-variant'
                }`}
              >
                {stage.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute -bottom-8 whitespace-nowrap rounded-full bg-surface-tint px-3 py-1 text-xs font-bold text-on-primary"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Processing...
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-14 w-full rounded-lg border border-glass-border bg-surface-lowest/60 p-4 text-center font-mono text-sm text-on-surface-variant">
        {step === 0 && '> Patient checks in via Helty. Appointment confirmed.'}
        {step === 1 && '> Vitals recorded. Nurse notified automatically.'}
        {step === 2 && '> Doctor consultation logged. Prescription generated.'}
        {step === 3 && '> Invoice created. Insurance claim submitted.'}
      </div>
    </div>
  );
};

export const ROIChart: React.FC = () => {
  const [view, setView] = useState<'efficiency' | 'cost'>('efficiency');

  return (
    <div className="glass-card flex flex-col items-center gap-8 rounded-2xl p-6 md:flex-row md:p-8">
      <div className="min-w-60 flex-1">
        <h3 className="mb-2 font-display text-xl font-bold text-on-surface">Real Results</h3>
        <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
          Illustrative comparison based on customer-reported operational metrics: task completion rate and weekly admin
          hours.
        </p>

        <div className="flex w-fit gap-2 rounded-full border border-glass-border bg-surface-low p-1">
          <button
            type="button"
            onClick={() => setView('efficiency')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              view === 'efficiency'
                ? 'bg-surface-tint text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Efficiency
          </button>
          <button
            type="button"
            onClick={() => setView('cost')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              view === 'cost'
                ? 'bg-surface-tint text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Cost Savings
          </button>
        </div>

        <div className="mt-6 flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-400">
          <TrendingUp size={20} />
          <span>
            {view === 'efficiency'
              ? 'Task completion: 32% to 91%'
              : 'Weekly admin time: 18 hours to 7 hours'}
          </span>
        </div>
      </div>

      <div className="relative flex h-64 w-full max-w-xs items-end justify-between gap-4 rounded-xl border border-glass-border bg-surface-lowest/50 p-6">
        <div className="flex flex-1 flex-col items-center justify-end gap-2">
          <div className="text-xs font-semibold text-on-surface">
            {view === 'efficiency' ? '32%' : '18 hrs'}
          </div>
          <div className="text-xs font-medium text-on-surface-variant">Before</div>
          <motion.div
            className="w-full rounded-t-md bg-surface-highest"
            initial={{ height: '20%' }}
            animate={{ height: view === 'efficiency' ? '30%' : '90%' }}
            transition={{ type: 'spring', stiffness: 60 }}
            aria-hidden
          />
        </div>
        <div className="flex flex-1 flex-col items-center justify-end gap-2">
          <div className="text-xs font-semibold text-surface-tint">
            {view === 'efficiency' ? '91%' : '7 hrs'}
          </div>
          <div className="text-xs font-medium text-surface-tint">With Vessel</div>
          <motion.div
            className="relative w-full overflow-hidden rounded-t-md bg-surface-tint"
            initial={{ height: '20%' }}
            animate={{ height: view === 'efficiency' ? '90%' : '40%' }}
            transition={{ type: 'spring', stiffness: 60, delay: 0.1 }}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
};
