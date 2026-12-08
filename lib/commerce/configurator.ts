import { getProductPricing } from './pricing/engine';
import type { Money, QuoteInput, QuoteResult } from './pricing/types';

export const CONFIGURATOR_DRAFT_KEY = 'vessel.configurator.draft';
export const CONFIGURATOR_CLIENT_KEY = 'vessel.configurator.clientKey';
export const CONFIGURATOR_DRAFT_VERSION = 1 as const;

export interface ConfiguratorDraft {
  version: typeof CONFIGURATOR_DRAFT_VERSION;
  productId: string;
  orgName: string;
  contactEmail: string;
  facilityOptionId?: string;
  tierId: string;
  moduleIds: string[];
  supportPlanId: string;
  branchCount: number;
  step: number;
  updatedAt: string;
}

export function defaultDraftForProduct(productId: string): ConfiguratorDraft {
  const pricing = getProductPricing(productId);
  const facility = pricing?.facilityOptions?.[0];
  const tierId =
    facility?.suggestedTierId ?? pricing?.tiers.find((t) => !t.enterpriseOnly)?.id ?? pricing?.tiers[0]?.id ?? '';
  const supportPlanId = pricing?.support[0]?.id ?? 'standard';

  return {
    version: CONFIGURATOR_DRAFT_VERSION,
    productId,
    orgName: '',
    contactEmail: '',
    facilityOptionId: facility?.id,
    tierId,
    moduleIds: [],
    supportPlanId,
    branchCount: 1,
    step: 0,
    updatedAt: new Date().toISOString(),
  };
}

export function draftToQuoteInput(draft: ConfiguratorDraft): QuoteInput {
  return {
    productId: draft.productId,
    facilityOptionId: draft.facilityOptionId,
    tierId: draft.tierId,
    moduleIds: draft.moduleIds,
    supportPlanId: draft.supportPlanId,
    branchCount: Math.max(1, draft.branchCount),
  };
}

export function readDraft(): ConfiguratorDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONFIGURATOR_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConfiguratorDraft;
    if (parsed?.version !== CONFIGURATOR_DRAFT_VERSION || !parsed.productId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getOrCreateClientKey(): string {
  if (typeof window === 'undefined') return '';
  try {
    const existing = window.localStorage.getItem(CONFIGURATOR_CLIENT_KEY);
    if (existing) return existing;
    const key =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `ck-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(CONFIGURATOR_CLIENT_KEY, key);
    return key;
  } catch {
    return `ck-ephemeral-${Date.now().toString(36)}`;
  }
}

export function writeDraft(draft: ConfiguratorDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      CONFIGURATOR_DRAFT_KEY,
      JSON.stringify({ ...draft, updatedAt: new Date().toISOString() }),
    );
  } catch {
    // Quota / private mode — ignore; quote still works in-session.
  }
}

/** Debounced server sync for abandoned-config capture (Phase 7). */
export function syncAbandonedDraft(
  draft: ConfiguratorDraft,
  opts?: { consent?: boolean },
): void {
  if (typeof window === 'undefined') return;
  const clientKey = getOrCreateClientKey();
  if (!clientKey) return;

  const hasContact = Boolean(draft.contactEmail?.trim() || draft.orgName?.trim());
  if (!hasContact && draft.step < 1) return;
  // Only upload identifiable drafts after explicit resume consent.
  if (hasContact && !opts?.consent) return;

  const payload = JSON.stringify({ clientKey, draft });
  try {
    void fetch('/api/abandoned-configs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Best-effort beacon.
    });
  } catch {
    // ignore
  }
}

export function canAdvanceConfiguratorStep(draft: ConfiguratorDraft, step: number): boolean {
  if (step <= 0) {
    const email = draft.contactEmail.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return Boolean(draft.productId && draft.orgName.trim() && emailOk);
  }
  if (step === 1) {
    return draft.branchCount >= 1 && Boolean(draft.tierId || draft.facilityOptionId);
  }
  if (step === 2) return Boolean(draft.tierId);
  if (step === 3) return Boolean(draft.supportPlanId);
  return true;
}

/** Persist an immutable quotation, then hand its public id to checkout. */
export async function createCheckoutHandoff(
  draft: ConfiguratorDraft,
): Promise<{ href: string; publicId: string }> {
  const input = draftToQuoteInput(draft);
  const res = await fetch('/api/quotations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      input,
      orgName: draft.orgName.trim() || undefined,
      contactEmail: draft.contactEmail.trim() || undefined,
      status: 'draft',
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    // Offline / DB unavailable — fall back to URL config so checkout still opens.
    return { href: checkoutHref(draft), publicId: '' };
  }
  const publicId = data.quotation?.publicId as string;
  return {
    href: `/checkout?quote=${encodeURIComponent(publicId)}`,
    publicId,
  };
}

export function clearDraft(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CONFIGURATOR_DRAFT_KEY);
  } catch {
    // ignore
  }
}

export function formatQuoteAmount(amount: Money | 'custom' | 'included'): string {
  if (amount === 'custom') return 'Custom';
  if (amount === 'included') return 'Included';
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: amount.currency,
    maximumFractionDigits: 0,
  }).format(amount.amount);
}

export function formatCadenceTotal(
  amount: Money | 'custom' | 'included',
  cadence: 'monthly' | 'one_time',
): string {
  const base = formatQuoteAmount(amount);
  if (amount === 'custom' || amount === 'included') return base;
  return cadence === 'monthly' ? `${base}/mo` : base;
}

export function consultationHref(productName: string, draft: ConfiguratorDraft): string {
  const subject = encodeURIComponent(`Enterprise consultation — ${productName}`);
  const lines = [
    `Product: ${productName}`,
    draft.orgName ? `Organisation: ${draft.orgName}` : null,
    draft.contactEmail ? `Email: ${draft.contactEmail}` : null,
    `Package: ${draft.tierId}`,
    `Branches: ${draft.branchCount}`,
    draft.moduleIds.length ? `Modules: ${draft.moduleIds.join(', ')}` : null,
  ].filter(Boolean);
  const message = encodeURIComponent(lines.join('\n'));
  return `/contact?subject=${subject}&message=${message}`;
}

export function checkoutHref(draft: ConfiguratorDraft, quote?: QuoteResult): string {
  const params = new URLSearchParams({
    product: draft.productId,
    tier: draft.tierId,
    branches: String(draft.branchCount),
  });
  if (draft.facilityOptionId) params.set('facility', draft.facilityOptionId);
  if (draft.moduleIds.length) params.set('modules', draft.moduleIds.join(','));
  if (draft.supportPlanId) params.set('support', draft.supportPlanId);
  if (quote?.requiresConsultation) params.set('consult', '1');
  if (draft.orgName.trim()) params.set('org', draft.orgName.trim());
  if (draft.contactEmail.trim()) params.set('email', draft.contactEmail.trim());
  return `/checkout?${params.toString()}`;
}
