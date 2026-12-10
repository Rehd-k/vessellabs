'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { SecondaryPageShell } from '../component/SecondaryPageShell';
import { fieldClass } from '../component/UIComponents';
import {
  calculateQuote,
  formatCadenceTotal,
  formatNaira,
  formatQuoteAmount,
  getProductById,
  getProductPricing,
  type QuoteInput,
} from '@/lib/commerce';

const STEPS = [
  'Organisation',
  'Review order',
  'Contract',
  'Payment',
  'Provisioning',
] as const;

type SerializedOrder = {
  publicId: string;
  status: string;
  productId: string;
  productName: string;
  requiresConsultation: boolean;
  organisation: {
    orgName: string | null;
    contactName: string | null;
    contactEmail: string | null;
    contactPhone: string | null;
    orgAddress: string | null;
  };
  quote: {
    lines?: Array<{
      id: string;
      label: string;
      amount: { amount: number; currency: string } | 'custom' | 'included';
      cadence: 'one_time' | 'monthly' | 'usage';
    }>;
    implementationTotal?: { amount: number; currency: string } | 'custom';
    monthlyTotal?: { amount: number; currency: string } | 'custom';
    requiresConsultation?: boolean;
  };
  implementationAmount: number | null;
  implementationCustom: boolean;
  monthlyAmount: number | null;
  monthlyCustom: boolean;
  contract: {
    title: string;
    bodyMarkdown: string;
    status: string;
    version: number;
    signedAt: string | null;
  } | null;
};

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const existingOrderId = searchParams.get('order');
  const quotePublicId = searchParams.get('quote');

  const productIdParam = searchParams.get('product') ?? 'helty';
  const tierId = searchParams.get('tier') ?? '';
  const branches = Number.parseInt(searchParams.get('branches') ?? '1', 10) || 1;
  const facility = searchParams.get('facility') ?? undefined;
  const modules = (searchParams.get('modules') ?? '')
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);
  const support = searchParams.get('support') ?? 'standard';
  const consultParam = searchParams.get('consult') === '1';
  const orgFromConfig = searchParams.get('org') ?? '';
  const emailFromConfig = searchParams.get('email') ?? '';

  const [quotedInput, setQuotedInput] = useState<QuoteInput | null>(null);
  const [quotationOrg, setQuotationOrg] = useState<{ orgName?: string; contactEmail?: string }>(
    {},
  );

  const productId = quotedInput?.productId ?? productIdParam;
  const product = getProductById(productId);
  const pricing = getProductPricing(productId);
  const resolvedTierId =
    quotedInput?.tierId ||
    tierId ||
    pricing?.tiers.find((t) => !t.enterpriseOnly)?.id ||
    '';

  const quoteInput: QuoteInput = useMemo(
    () =>
      quotedInput ?? {
        productId,
        facilityOptionId: facility,
        tierId: resolvedTierId,
        moduleIds: modules,
        supportPlanId: support,
        branchCount: branches,
      },
    [quotedInput, productId, facility, resolvedTierId, modules, support, branches],
  );

  const liveQuote = useMemo(() => calculateQuote(quoteInput), [quoteInput]);

  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<SerializedOrder | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(false);

  const [orgName, setOrgName] = useState(orgFromConfig);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState(emailFromConfig);
  const [contactPhone, setContactPhone] = useState('');
  const [orgAddress, setOrgAddress] = useState('');

  useEffect(() => {
    if (!quotePublicId || existingOrderId) return;
    let cancelled = false;
    (async () => {
      setBusy(true);
      try {
        const res = await fetch(`/api/quotations/${encodeURIComponent(quotePublicId)}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load quotation');
        if (cancelled) return;
        const quotation = data.quotation as {
          input: QuoteInput;
          orgName?: string | null;
          contactEmail?: string | null;
        };
        setQuotedInput(quotation.input);
        setQuotationOrg({
          orgName: quotation.orgName ?? undefined,
          contactEmail: quotation.contactEmail ?? undefined,
        });
        if (quotation.orgName) setOrgName(quotation.orgName);
        if (quotation.contactEmail) setContactEmail(quotation.contactEmail);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load quotation');
      } finally {
        if (!cancelled) setBusy(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [quotePublicId, existingOrderId]);

  useEffect(() => {
    if (!existingOrderId) return;
    let cancelled = false;
    (async () => {
      setBusy(true);
      try {
        const res = await fetch(`/api/checkout/orders/${existingOrderId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load order');
        if (cancelled) return;
        const loaded = data.order as SerializedOrder;
        setOrder(loaded);
        setOrgName(loaded.organisation.orgName ?? '');
        setContactName(loaded.organisation.contactName ?? '');
        setContactEmail(loaded.organisation.contactEmail ?? '');
        setContactPhone(loaded.organisation.contactPhone ?? '');
        setOrgAddress(loaded.organisation.orgAddress ?? '');
        if (loaded.status === 'paid') setStep(4);
        else if (loaded.status === 'awaiting_payment' || loaded.status === 'consultation')
          setStep(3);
        else if (loaded.contract) setStep(2);
        else setStep(1);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load order');
      } finally {
        if (!cancelled) setBusy(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [existingOrderId]);

  const requiresConsultation =
    order?.requiresConsultation ?? liveQuote.requiresConsultation ?? consultParam;

  async function createOrderAndContinue() {
    setError(null);
    setBusy(true);
    try {
      const res = await fetch('/api/checkout/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input: quoteInput,
          organisation: {
            orgName,
            contactName,
            contactEmail,
            contactPhone,
            orgAddress,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not create order');
      const created = data.order as SerializedOrder;
      setOrder(created);
      router.replace(`/checkout?order=${encodeURIComponent(created.publicId)}`);
      setStep(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create order');
    } finally {
      setBusy(false);
    }
  }

  async function generateContract() {
    if (!order) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/checkout/orders/${order.publicId}/contract`, {
        method: 'POST',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not generate contract');
      setOrder((prev) =>
        prev
          ? {
              ...prev,
              contract: data.contract,
              status: 'awaiting_signature',
            }
          : prev,
      );
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not generate contract');
    } finally {
      setBusy(false);
    }
  }

  async function signContract() {
    if (!order) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/checkout/orders/${order.publicId}/sign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          signerName: contactName || order.organisation.contactName,
          signerEmail: contactEmail || order.organisation.contactEmail,
          accepted,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not sign contract');
      setOrder(data.order as SerializedOrder);
      setStep(3);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign contract');
    } finally {
      setBusy(false);
    }
  }

  async function startPayment() {
    if (!order) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch(`/api/checkout/orders/${order.publicId}/pay`, {
        method: 'POST',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start payment');
      window.location.href = data.payment.authorizationUrl as string;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start payment');
      setBusy(false);
    }
  }

  const displayQuote = order?.quote ?? liveQuote;
  const quoteLines = Array.isArray(displayQuote.lines) ? displayQuote.lines : liveQuote.lines;

  return (
    <SecondaryPageShell rhythm="ice">
      <section className="px-5 py-16 md:px-12 md:py-24 xl:px-20">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
            Ready for departure?
          </p>
          <p className="mt-3 font-mono text-sm text-on-surface-variant">
            0{step + 1} / 0{STEPS.length}
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
            Checkout
          </h1>
          <p className="mt-4 text-lg text-on-surface-variant">
            Organisation details, licence agreement, and Paystack payment for{' '}
            {order?.productName ?? product?.name ?? 'your vessel'}. Payment is confirmed only after
            webhook or server-side verification.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {STEPS.map((label, index) => (
              <span
                key={label}
                className={`rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-wide ${
                  index === step
                    ? 'bg-button text-on-button'
                    : index < step
                      ? 'border border-surface-tint/50 text-surface-tint'
                      : 'border border-glass-border text-on-surface-variant'
                }`}
              >
                {label}
              </span>
            ))}
          </div>

          {error ? (
            <div className="mt-6 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-on-surface">
              {error}
            </div>
          ) : null}

          <div className="mt-10 space-y-6">
            {step === 0 && (
              <div className="space-y-4 rounded-2xl border border-glass-border bg-surface/50 p-6">
                <h2 className="font-display text-xl font-semibold text-on-surface">Organisation</h2>
                <p className="text-sm text-on-surface-variant">
                  {quotationOrg.orgName || orgFromConfig
                    ? 'Confirm the details from your configuration. Add a contact name for the agreement.'
                    : 'We use these details on your licence agreement and Paystack receipt.'}
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                      Organisation name
                    </span>
                    <input
                      className={fieldClass}
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      autoComplete="organization"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                      Contact name
                    </span>
                    <input
                      className={fieldClass}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      autoComplete="name"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                      Work email
                    </span>
                    <input
                      type="email"
                      className={fieldClass}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                      Phone
                    </span>
                    <input
                      className={fieldClass}
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      autoComplete="tel"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                      Address
                    </span>
                    <textarea
                      className={fieldClass}
                      rows={3}
                      value={orgAddress}
                      onChange={(e) => setOrgAddress(e.target.value)}
                    />
                  </label>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4 rounded-2xl border border-glass-border bg-surface/50 p-6">
                <h2 className="font-display text-xl font-semibold text-on-surface">Review order</h2>
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-on-surface-variant">Product</dt>
                    <dd className="font-medium text-on-surface">
                      {order?.productName ?? product?.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-on-surface-variant">Organisation</dt>
                    <dd className="font-medium text-on-surface">
                      {order?.organisation.orgName ?? orgName}
                    </dd>
                  </div>
                </dl>
                {requiresConsultation ? (
                  <div className="rounded-xl border border-[#D7B77A]/40 bg-[#D7B77A]/10 p-4 text-sm text-on-surface-variant">
                    This configuration needs consultation. You can still sign the framework
                    agreement; payment stays with our team.
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-glass-border p-4">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                        Implementation
                      </p>
                      <p className="mt-2 font-mono text-xl text-on-surface">
                        {order
                          ? order.implementationCustom
                            ? 'Custom'
                            : formatNaira(order.implementationAmount ?? 0)
                          : formatQuoteAmount(liveQuote.implementationTotal)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-glass-border p-4">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-on-surface-variant">
                        Monthly
                      </p>
                      <p className="mt-2 font-mono text-xl text-surface-tint">
                        {order
                          ? order.monthlyCustom
                            ? 'Custom'
                            : `${formatNaira(order.monthlyAmount ?? 0)}/mo`
                          : formatCadenceTotal(liveQuote.monthlyTotal, 'monthly')}
                      </p>
                    </div>
                  </div>
                )}
                <ul className="space-y-2 border-t border-glass-border pt-4 text-sm">
                  {quoteLines.map((line) => (
                    <li key={line.id} className="flex justify-between gap-4">
                      <span className="text-on-surface-variant">{line.label}</span>
                      <span className="font-mono text-on-surface">
                        {formatCadenceTotal(
                          line.amount as Parameters<typeof formatCadenceTotal>[0],
                          line.cadence === 'monthly' ? 'monthly' : 'one_time',
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4 rounded-2xl border border-glass-border bg-surface/50 p-6">
                <h2 className="font-display text-xl font-semibold text-on-surface">
                  {order?.contract?.title ?? 'Licence agreement'}
                </h2>
                <p className="font-mono text-xs text-on-surface-variant">
                  Version {order?.contract?.version ?? ','} · clickwrap e-sign
                </p>
                <div className="max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-glass-border bg-surface/40 p-4 text-sm leading-relaxed text-on-surface-variant">
                  {order?.contract?.bodyMarkdown ?? 'Generate the contract to continue.'}
                </div>
                <label className="flex items-start gap-3 text-sm text-on-surface">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={accepted}
                    onChange={(e) => setAccepted(e.target.checked)}
                  />
                  <span>
                    I am authorised to bind this organisation and I agree to the licence terms above.
                  </span>
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 rounded-2xl border border-glass-border bg-surface/50 p-6">
                <h2 className="font-display text-xl font-semibold text-on-surface">Payment</h2>
                {requiresConsultation || order?.status === 'consultation' ? (
                  <>
                    <p className="text-on-surface-variant">
                      Enterprise and custom scope are not charged through self-serve Paystack.
                      Our team will follow up with a tailored commercial schedule.
                    </p>
                    <Link
                      href={`/contact?subject=${encodeURIComponent(`Consultation , ${order?.productName ?? product?.name ?? 'Vessel'}`)}`}
                      className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
                    >
                      Talk to our team
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="text-on-surface-variant">
                      You will pay the implementation fee now via Paystack (₦). Subscription billing
                      continues monthly after go-live. Paid status is confirmed by webhook , not by
                      this browser redirect alone.
                    </p>
                    <p className="font-mono text-2xl text-surface-tint">
                      {formatNaira(order?.implementationAmount ?? 0)}
                    </p>
                  </>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 rounded-2xl border border-glass-border bg-surface/50 p-6">
                <h2 className="font-display text-xl font-semibold text-on-surface">
                  Provisioning queued
                </h2>
                <p className="text-on-surface-variant">
                  Payment verified. We&apos;re creating your organisation account and queuing
                  implementation. Your order reference is{' '}
                  <span className="font-mono text-surface-tint">{order?.publicId}</span>.
                </p>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {step > 0 && step < 4 ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface disabled:opacity-40"
              >
                Back
              </button>
            ) : null}

            {step === 0 ? (
              <button
                type="button"
                disabled={busy || !orgName || !contactName || !contactEmail}
                onClick={() => void createOrderAndContinue()}
                className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold disabled:opacity-40"
              >
                {busy ? 'Saving…' : 'Continue'}
              </button>
            ) : null}

            {step === 1 ? (
              <button
                type="button"
                disabled={busy || !order}
                onClick={() => void generateContract()}
                className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold disabled:opacity-40"
              >
                {busy ? 'Preparing…' : 'Continue to contract'}
              </button>
            ) : null}

            {step === 2 ? (
              <button
                type="button"
                disabled={busy || !accepted || !order?.contract}
                onClick={() => void signContract()}
                className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold disabled:opacity-40"
              >
                {busy ? 'Signing…' : 'Sign & continue'}
              </button>
            ) : null}

            {step === 3 && !requiresConsultation && order?.status !== 'consultation' ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => void startPayment()}
                className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold disabled:opacity-40"
              >
                {busy ? 'Redirecting…' : 'Pay with Paystack'}
              </button>
            ) : null}

            <Link
              href={product ? `/configure?product=${product.slug}` : '/configure'}
              className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface hover:border-surface-tint"
            >
              Back to configurator
            </Link>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <SecondaryPageShell rhythm="ice">
          <div className="px-5 py-24 text-center text-on-surface-variant">Loading checkout…</div>
        </SecondaryPageShell>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
