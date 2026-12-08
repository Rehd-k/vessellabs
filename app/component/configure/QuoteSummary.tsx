'use client';

import { useEffect, useId, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import type { CatalogueProduct } from '@/lib/commerce';
import {
  formatCadenceTotal,
  type ConfiguratorDraft,
  type ProductPricing,
  type QuoteResult,
} from '@/lib/commerce';

export function QuoteSummaryPanel({
  product,
  pricing,
  draft,
  quote,
  tierName,
  facilityLabel,
  supportName,
  primaryLabel,
  onPrimaryAction,
  primaryDisabled = false,
}: {
  product: CatalogueProduct;
  pricing?: ProductPricing;
  draft: ConfiguratorDraft;
  quote: QuoteResult;
  tierName: string;
  facilityLabel?: string;
  supportName: string;
  primaryLabel: string;
  onPrimaryAction: () => void;
  primaryDisabled?: boolean;
}) {
  return (
    <div className="flex h-full flex-col">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-surface-variant">
        Voyage summary
      </p>
      <h2 className="mt-2 font-display text-xl font-semibold text-on-surface">{product.name}</h2>
      {draft.orgName ? (
        <p className="mt-1 text-sm text-on-surface-variant">{draft.orgName}</p>
      ) : null}

      <dl className="mt-6 space-y-3 text-sm">
        {facilityLabel ? (
          <div className="flex justify-between gap-4">
            <dt className="text-on-surface-variant">Scale</dt>
            <dd className="text-right font-medium text-on-surface">{facilityLabel}</dd>
          </div>
        ) : null}
        <div className="flex justify-between gap-4">
          <dt className="text-on-surface-variant">Branches</dt>
          <dd className="font-medium text-on-surface">{draft.branchCount}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-on-surface-variant">Package</dt>
          <dd className="font-medium text-on-surface">{tierName || '—'}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-on-surface-variant">Support</dt>
          <dd className="font-medium text-on-surface">{supportName}</dd>
        </div>
        {draft.moduleIds.length > 0 ? (
          <div className="flex justify-between gap-4">
            <dt className="text-on-surface-variant">Modules</dt>
            <dd className="font-medium text-on-surface">{draft.moduleIds.length}</dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-6 border-t border-glass-border pt-5">
        {quote.requiresConsultation ? (
          <div>
            <p className="font-display text-lg font-semibold text-on-surface">Consultation required</p>
            <p className="mt-2 text-sm text-on-surface-variant">
              Enterprise and custom scope are priced with our team — not a catalogue estimate.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-on-surface-variant">Implementation</span>
              <span className="font-mono text-on-surface">
                {formatCadenceTotal(quote.implementationTotal, 'one_time')}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-on-surface-variant">Monthly</span>
              <span className="font-mono text-lg font-semibold text-surface-tint">
                {formatCadenceTotal(quote.monthlyTotal, 'monthly')}
              </span>
            </div>
          </div>
        )}
      </div>

      {quote.lines.length > 0 && !quote.requiresConsultation ? (
        <ul className="mt-5 max-h-40 space-y-2 overflow-y-auto text-xs text-on-surface-variant">
          {quote.lines.map((line) => (
            <li key={line.id} className="flex justify-between gap-3">
              <span className="truncate">{line.label}</span>
              <span className="shrink-0 font-mono">
                {formatCadenceTotal(
                  line.amount,
                  line.cadence === 'monthly' ? 'monthly' : 'one_time',
                )}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {pricing?.disclaimer || quote.disclaimer ? (
        <p className="mt-4 text-xs text-on-surface-variant">
          {quote.disclaimer ?? pricing?.disclaimer}
        </p>
      ) : null}

      <button
        type="button"
        disabled={primaryDisabled}
        onClick={onPrimaryAction}
        className="btn-primary-bloom mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold disabled:opacity-50"
      >
        {primaryLabel}
      </button>
    </div>
  );
}

export function MobileQuoteSheet({
  product,
  pricing,
  draft,
  quote,
  tierName,
  facilityLabel,
  supportName,
  primaryLabel,
  onPrimaryAction,
  primaryDisabled = false,
}: {
  product: CatalogueProduct;
  pricing?: ProductPricing;
  draft: ConfiguratorDraft;
  quote: QuoteResult;
  tierName: string;
  facilityLabel?: string;
  supportName: string;
  primaryLabel: string;
  onPrimaryAction: () => void;
  primaryDisabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const headline = quote.requiresConsultation
    ? 'Consultation'
    : formatCadenceTotal(quote.monthlyTotal, 'monthly');

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-glass-border bg-[#071725]/95 p-4 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-container-max items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-full border border-glass-border px-4 py-3 text-left"
            aria-expanded={open}
          >
            <span className="min-w-0">
              <span className="block truncate font-mono text-[0.65rem] uppercase tracking-[0.16em] text-on-surface-variant">
                {product.name}
              </span>
              <span className="mt-0.5 block truncate font-mono text-sm text-surface-tint">
                {headline}
              </span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-on-surface-variant" aria-hidden />
          </button>
          <button
            type="button"
            disabled={primaryDisabled}
            onClick={onPrimaryAction}
            className="btn-primary-bloom inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold disabled:opacity-50"
          >
            {quote.requiresConsultation ? 'Talk' : 'Continue'}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-labelledby={titleId}>
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close summary"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border border-glass-border bg-[#102C40] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id={titleId} className="font-display text-lg font-semibold text-on-surface">
                Voyage summary
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-glass-border text-on-surface"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <QuoteSummaryPanel
              product={product}
              pricing={pricing}
              draft={draft}
              quote={quote}
              tierName={tierName}
              facilityLabel={facilityLabel}
              supportName={supportName}
              primaryLabel={primaryLabel}
              onPrimaryAction={onPrimaryAction}
              primaryDisabled={primaryDisabled}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
