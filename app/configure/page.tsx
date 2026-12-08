'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { Navbar } from '../component/Navbar';
import { Footer } from '../component/sections/Footer';
import { MobileQuoteSheet, QuoteSummaryPanel } from '../component/configure/QuoteSummary';
import { fieldClass } from '../component/UIComponents';
import {
  FLEET,
  calculateQuote,
  canAdvanceConfiguratorStep,
  consultationHref,
  createCheckoutHandoff,
  defaultDraftForProduct,
  draftToQuoteInput,
  formatCadenceTotal,
  formatNaira,
  formatQuoteAmount,
  getProductById,
  getProductBySlug,
  getProductPricing,
  readDraft,
  syncAbandonedDraft,
  writeDraft,
  type ConfiguratorDraft,
} from '@/lib/commerce';

const STEPS = ['Organisation', 'Scale', 'Package', 'Modules', 'Review'] as const;

function optionCardClass(selected: boolean) {
  return `rounded-2xl border p-5 text-left transition-colors ${
    selected
      ? 'border-surface-tint bg-surface/60'
      : 'border-glass-border bg-surface/30 hover:border-surface-tint/60'
  }`;
}

function ConfigureContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productSlug = searchParams.get('product') ?? 'helty';
  const urlProduct = getProductBySlug(productSlug) ?? FLEET[0];

  const [hydrated, setHydrated] = useState(false);
  const [resumeConsent, setResumeConsent] = useState(false);
  const [handoffBusy, setHandoffBusy] = useState(false);
  const [stepError, setStepError] = useState<string | null>(null);
  const [draft, setDraft] = useState<ConfiguratorDraft>(() =>
    defaultDraftForProduct(urlProduct.id),
  );

  useEffect(() => {
    const stored = readDraft();
    if (stored && stored.productId === urlProduct.id) {
      setDraft({ ...stored, step: Math.min(Math.max(stored.step, 0), STEPS.length - 1) });
    } else {
      setDraft(defaultDraftForProduct(urlProduct.id));
    }
    setHydrated(true);
  }, [urlProduct.id]);

  useEffect(() => {
    if (!hydrated) return;
    writeDraft(draft);
    const timer = window.setTimeout(
      () => syncAbandonedDraft(draft, { consent: resumeConsent }),
      1200,
    );
    return () => window.clearTimeout(timer);
  }, [draft, hydrated, resumeConsent]);

  const product = getProductById(draft.productId) ?? urlProduct;
  const pricing = getProductPricing(product.id);

  const quote = useMemo(
    () => calculateQuote(draftToQuoteInput(draft)),
    [draft],
  );

  const selectedTier = pricing?.tiers.find((t) => t.id === draft.tierId);
  const selectedFacility = pricing?.facilityOptions?.find(
    (f) => f.id === draft.facilityOptionId,
  );
  const selectedSupport = pricing?.support.find((s) => s.id === draft.supportPlanId);

  const primaryLabel = quote.requiresConsultation
    ? 'Request consultation'
    : handoffBusy
      ? 'Preparing checkout…'
      : 'Proceed to checkout →';

  const setStep = (next: number) => {
    setStepError(null);
    if (next > draft.step) {
      for (let i = draft.step; i < next; i += 1) {
        if (!canAdvanceConfiguratorStep(draft, i)) {
          setStepError('Complete the current step before continuing.');
          return;
        }
      }
    }
    setDraft((prev) => ({ ...prev, step: Math.min(Math.max(next, 0), STEPS.length - 1) }));
  };

  const goNext = () => {
    if (!canAdvanceConfiguratorStep(draft, step)) {
      setStepError(
        step === 0
          ? 'Add organisation name and a valid work email to continue.'
          : 'Complete this step before continuing.',
      );
      return;
    }
    setStepError(null);
    setStep(step + 1);
  };

  const proceedToCheckout = async () => {
    if (quote.requiresConsultation) {
      router.push(consultationHref(product.name, draft));
      return;
    }
    setHandoffBusy(true);
    setStepError(null);
    try {
      const { href } = await createCheckoutHandoff(draft);
      router.push(href);
    } catch {
      setStepError('Could not prepare checkout. Try again or contact the team.');
      setHandoffBusy(false);
    }
  };

  const selectProduct = (productId: string) => {
    setDraft((prev) => ({
      ...defaultDraftForProduct(productId),
      orgName: prev.orgName,
      contactEmail: prev.contactEmail,
      step: prev.step,
    }));
  };

  const selectFacility = (facilityOptionId: string) => {
    const facility = pricing?.facilityOptions?.find((f) => f.id === facilityOptionId);
    setDraft((prev) => ({
      ...prev,
      facilityOptionId,
      tierId: facility?.suggestedTierId ?? prev.tierId,
    }));
  };

  const toggleModule = (moduleId: string) => {
    setDraft((prev) => {
      const has = prev.moduleIds.includes(moduleId);
      return {
        ...prev,
        moduleIds: has
          ? prev.moduleIds.filter((id) => id !== moduleId)
          : [...prev.moduleIds, moduleId],
      };
    });
  };

  const step = draft.step;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Navbar />
      <main id="main-content" className="grow band-sequence pt-24 pb-28 lg:pb-0">
        <section className="px-5 py-16 md:px-12 xl:px-20">
          <div className="mx-auto grid max-w-container-max gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
                Vessel / Solution configurator
              </p>
              <p className="mt-3 font-mono text-sm text-on-surface-variant">
                0{step + 1} / 0{STEPS.length}
              </p>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-on-surface md:text-4xl">
                Let&apos;s find the right vessel.
              </h1>
              <p className="mt-3 max-w-xl text-on-surface-variant">
                Chart your course for {product.name}. Pricing updates live as you configure —
                enterprise and custom scope go to consultation.
              </p>

              <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Configurator stages">
                {STEPS.map((label, index) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={index === step}
                    onClick={() => setStep(index)}
                    className={`rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                      index === step
                        ? 'bg-button text-on-button'
                        : 'border border-glass-border text-on-surface-variant hover:border-surface-tint'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-10 space-y-4">
                {step === 0 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-on-surface">
                        Organisation
                      </h2>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        Confirm the product and leave a name so we can resume this draft later.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {FLEET.filter((p) => p.available).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectProduct(item.id)}
                          className={optionCardClass(draft.productId === item.id)}
                        >
                          <div className="font-display text-lg font-semibold text-on-surface">
                            {item.name}
                          </div>
                          <p className="mt-1 text-sm text-on-surface-variant">{item.industryLabel}</p>
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                          Organisation name
                        </span>
                        <input
                          type="text"
                          value={draft.orgName}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, orgName: e.target.value }))
                          }
                          className={fieldClass}
                          placeholder="Acme Clinics"
                          autoComplete="organization"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                          Work email
                        </span>
                        <input
                          type="email"
                          value={draft.contactEmail}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, contactEmail: e.target.value }))
                          }
                          className={fieldClass}
                          placeholder="you@organisation.com"
                          autoComplete="email"
                        />
                      </label>
                    </div>

                    <label className="flex items-start gap-3 rounded-2xl border border-glass-border bg-surface/30 p-4 text-sm text-on-surface-variant">
                      <input
                        type="checkbox"
                        checked={resumeConsent}
                        onChange={(e) => setResumeConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#39D6C1]"
                      />
                      <span>
                        Save this draft so Vessel can help if I leave mid-configuration. Contact
                        details stay on this device until I opt in.
                      </span>
                    </label>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-on-surface">Scale</h2>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        Facility size drives implementation. Extra branches use the published
                        multi-site discount.
                      </p>
                    </div>

                    {pricing?.facilityOptions?.length ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {pricing.facilityOptions.map((facility) => (
                          <button
                            key={facility.id}
                            type="button"
                            onClick={() => selectFacility(facility.id)}
                            className={optionCardClass(draft.facilityOptionId === facility.id)}
                          >
                            <div className="font-display text-lg font-semibold text-on-surface">
                              {facility.label}
                            </div>
                            {facility.description ? (
                              <p className="mt-1 text-sm text-on-surface-variant">
                                {facility.description}
                              </p>
                            ) : null}
                            <p className="mt-3 font-mono text-sm text-surface-tint">
                              Impl.{' '}
                              {facility.implementation === 'custom'
                                ? 'Custom'
                                : formatNaira(facility.implementation.amount)}
                            </p>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-glass-border bg-surface/40 p-6">
                        <p className="text-on-surface-variant">
                          Implementation follows the selected package for {product.name}. Set how
                          many locations you operate below.
                        </p>
                      </div>
                    )}

                    <label className="block max-w-xs">
                      <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                        Number of branches
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        value={draft.branchCount}
                        onChange={(e) => {
                          const value = Number.parseInt(e.target.value, 10);
                          setDraft((prev) => ({
                            ...prev,
                            branchCount: Number.isFinite(value)
                              ? Math.min(50, Math.max(1, value))
                              : 1,
                          }));
                        }}
                        className={fieldClass}
                      />
                      {pricing?.branchDiscount ? (
                        <p className="mt-2 text-xs text-on-surface-variant">
                          Branch 2 at 70% of base; further branches at 50%.
                        </p>
                      ) : null}
                    </label>
                  </div>
                )}

                {step === 2 && pricing && (
                  <div className="space-y-8">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-on-surface">Package</h2>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        Choose a subscription tier. Enterprise routes to a consultation instead of
                        a catalogue price.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {pricing.tiers.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setDraft((prev) => ({ ...prev, tierId: tier.id }))}
                          className={optionCardClass(draft.tierId === tier.id)}
                        >
                          <div className="font-display text-lg font-semibold text-on-surface">
                            {tier.name}
                          </div>
                          <div className="mt-2 font-mono text-sm text-surface-tint">
                            {tier.monthly === 'custom' || tier.enterpriseOnly
                              ? 'Consultation'
                              : `${formatNaira(tier.monthly.amount)}/mo`}
                          </div>
                          <ul className="mt-4 space-y-1.5 text-sm text-on-surface-variant">
                            {tier.features.slice(0, 4).map((feature) => (
                              <li key={feature} className="flex gap-2">
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-surface-tint"
                                  aria-hidden
                                />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </button>
                      ))}
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-on-surface">Support</h3>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        {pricing.support.map((plan) => (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({ ...prev, supportPlanId: plan.id }))
                            }
                            className={optionCardClass(draft.supportPlanId === plan.id)}
                          >
                            <div className="font-display font-semibold text-on-surface">
                              {plan.name}
                            </div>
                            <div className="mt-2 font-mono text-sm text-surface-tint">
                              {plan.monthly === 'included'
                                ? 'Included'
                                : `${formatNaira(plan.monthly.amount)}/mo`}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-on-surface">Modules</h2>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        Optional capabilities billed monthly on top of your package.
                      </p>
                    </div>

                    {pricing?.modules.length ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {pricing.modules.map((mod) => {
                          const selected = draft.moduleIds.includes(mod.id);
                          return (
                            <button
                              key={mod.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleModule(mod.id)}
                              className={optionCardClass(selected)}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <div className="font-display text-lg font-semibold text-on-surface">
                                    {mod.name}
                                  </div>
                                  {mod.unitLabel ? (
                                    <p className="mt-1 text-xs text-on-surface-variant">
                                      {mod.unitLabel}
                                    </p>
                                  ) : null}
                                </div>
                                {selected ? (
                                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface-tint text-[#071725]">
                                    <Check className="h-3.5 w-3.5" aria-hidden />
                                  </span>
                                ) : null}
                              </div>
                              <p className="mt-3 font-mono text-sm text-surface-tint">
                                {mod.monthly === 'custom'
                                  ? 'Custom'
                                  : `${formatNaira(mod.monthly.amount)}/mo`}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="rounded-2xl border border-dashed border-glass-border bg-surface/20 p-6">
                        <p className="text-on-surface-variant">
                          {product.name} does not have premium modules in the seed catalogue. Continue
                          to review your quote.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="font-display text-xl font-semibold text-on-surface">Review</h2>
                      <p className="mt-2 text-sm text-on-surface-variant">
                        Confirm the configuration before checkout. Payment and contracts arrive in a
                        later phase — this step hands off a clean quote.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-glass-border bg-surface/40 p-6">
                      <dl className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                            Product
                          </dt>
                          <dd className="mt-1 font-display font-semibold text-on-surface">
                            {product.name}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                            Package
                          </dt>
                          <dd className="mt-1 font-display font-semibold text-on-surface">
                            {selectedTier?.name ?? '—'}
                          </dd>
                        </div>
                        {selectedFacility ? (
                          <div>
                            <dt className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                              Scale
                            </dt>
                            <dd className="mt-1 text-on-surface">{selectedFacility.label}</dd>
                          </div>
                        ) : null}
                        <div>
                          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                            Branches
                          </dt>
                          <dd className="mt-1 text-on-surface">{draft.branchCount}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                            Support
                          </dt>
                          <dd className="mt-1 text-on-surface">{selectedSupport?.name ?? '—'}</dd>
                        </div>
                        <div>
                          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                            Modules
                          </dt>
                          <dd className="mt-1 text-on-surface">
                            {draft.moduleIds.length
                              ? pricing?.modules
                                  .filter((m) => draft.moduleIds.includes(m.id))
                                  .map((m) => m.name)
                                  .join(', ')
                              : 'None'}
                          </dd>
                        </div>
                      </dl>

                      {quote.requiresConsultation ? (
                        <div className="mt-6 rounded-xl border border-[#D7B77A]/40 bg-[#D7B77A]/10 p-4">
                          <p className="font-display font-semibold text-on-surface">
                            Consultation path
                          </p>
                          <p className="mt-2 text-sm text-on-surface-variant">
                            This configuration needs a tailored commercial conversation. No
                            catalogue price will be shown as final.
                          </p>
                        </div>
                      ) : (
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          <div className="rounded-xl border border-glass-border p-4">
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                              Implementation
                            </p>
                            <p className="mt-2 font-mono text-xl text-on-surface">
                              {formatQuoteAmount(quote.implementationTotal)}
                            </p>
                          </div>
                          <div className="rounded-xl border border-glass-border p-4">
                            <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                              Monthly
                            </p>
                            <p className="mt-2 font-mono text-xl text-surface-tint">
                              {formatCadenceTotal(quote.monthlyTotal, 'monthly')}
                            </p>
                          </div>
                        </div>
                      )}

                      {quote.lines.length > 0 ? (
                        <ul className="mt-6 space-y-2 border-t border-glass-border pt-5 text-sm">
                          {quote.lines.map((line) => (
                            <li key={line.id} className="flex justify-between gap-4">
                              <span className="text-on-surface-variant">{line.label}</span>
                              <span className="font-mono text-on-surface">
                                {formatCadenceTotal(
                                  line.amount,
                                  line.cadence === 'monthly' ? 'monthly' : 'one_time',
                                )}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                )}

                {stepError ? (
                  <p className="pt-2 text-sm text-red-300" role="status" aria-live="polite">
                    {stepError}
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-3 pt-4">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep(step - 1)}
                    className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface disabled:opacity-40"
                  >
                    Back
                  </button>
                  {step < STEPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={goNext}
                      className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
                    >
                      Continue
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={handoffBusy}
                      onClick={() => void proceedToCheckout()}
                      className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold disabled:opacity-50"
                    >
                      {primaryLabel}
                    </button>
                  )}
                  {quote.requiresConsultation && step < STEPS.length - 1 ? (
                    <Link
                      href={consultationHref(product.name, draft)}
                      className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface hover:border-surface-tint"
                    >
                      Skip to consultation
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>

            <aside className="hidden h-fit rounded-2xl border border-glass-border bg-surface/50 p-6 lg:sticky lg:top-28 lg:block">
              <QuoteSummaryPanel
                product={product}
                pricing={pricing}
                draft={draft}
                quote={quote}
                tierName={selectedTier?.name ?? '—'}
                facilityLabel={selectedFacility?.label}
                supportName={selectedSupport?.name ?? '—'}
                primaryLabel={primaryLabel}
                onPrimaryAction={() => void proceedToCheckout()}
                primaryDisabled={handoffBusy}
              />
            </aside>
          </div>
        </section>
      </main>

      <MobileQuoteSheet
        product={product}
        pricing={pricing}
        draft={draft}
        quote={quote}
        tierName={selectedTier?.name ?? '—'}
        facilityLabel={selectedFacility?.label}
        supportName={selectedSupport?.name ?? '—'}
        primaryLabel={primaryLabel}
        onPrimaryAction={() => {
          if (step < STEPS.length - 1) goNext();
          else void proceedToCheckout();
        }}
        primaryDisabled={handoffBusy}
      />

      <Footer />
    </div>
  );
}

export default function ConfigurePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center band-ocean text-on-surface">
          Loading configurator…
        </div>
      }
    >
      <ConfigureContent />
    </Suspense>
  );
}
