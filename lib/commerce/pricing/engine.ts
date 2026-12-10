import { heltyPricing } from './helty';
import { heltyDiagnosticsPricing } from './helty-diagnostics';
import { heltyPharmacyPricing } from './helty-pharmacy';
import { otherProductPricing } from './other-products';
import type {
  Money,
  ProductPricing,
  QuoteInput,
  QuoteLine,
  QuoteResult,
} from './types';

const PRICING_BY_PRODUCT: Record<string, ProductPricing> = {
  helty: heltyPricing,
  'helty-diagnostics': heltyDiagnosticsPricing,
  'helty-pharmacy': heltyPharmacyPricing,
  ...otherProductPricing,
};

export function getProductPricing(productId: string): ProductPricing | undefined {
  return PRICING_BY_PRODUCT[productId];
}

export function listProductPricing(): ProductPricing[] {
  return Object.values(PRICING_BY_PRODUCT);
}

function isMoney(value: Money | 'custom' | 'included'): value is Money {
  return typeof value === 'object' && value !== null && 'amount' in value;
}

function addMoney(a: Money, b: Money): Money {
  if (a.currency !== b.currency) {
    throw new Error(`Currency mismatch: ${a.currency} vs ${b.currency}`);
  }
  return { amount: a.amount + b.amount, currency: a.currency };
}

function branchMultiplier(pricing: ProductPricing, branchIndex: number): number {
  const discount = pricing.branchDiscount;
  if (!discount) return 1;
  if (branchIndex < discount.multipliers.length) {
    return discount.multipliers[branchIndex] ?? 1;
  }
  return discount.subsequentMultiplier;
}

/**
 * Pure quote calculator.
 * Pass `pricingOverride` when quoting from the DB catalogue so seed edits
 * never rewrite an already-frozen quotation path.
 */
export function calculateQuote(
  input: QuoteInput,
  pricingOverride?: ProductPricing,
): QuoteResult {
  const pricing = pricingOverride ?? getProductPricing(input.productId);
  if (!pricing) {
    return {
      productId: input.productId,
      status: 'proposed',
      lines: [],
      implementationTotal: 'custom',
      monthlyTotal: 'custom',
      requiresConsultation: true,
      disclaimer: 'Unknown product , consultation required.',
    };
  }

  const tier = pricing.tiers.find((t) => t.id === input.tierId);
  const facility = pricing.facilityOptions?.find((f) => f.id === input.facilityOptionId);
  const support = pricing.support.find((s) => s.id === input.supportPlanId);

  const lines: QuoteLine[] = [];
  let requiresConsultation = false;
  let monthly: Money | 'custom' = { amount: 0, currency: 'NGN' };
  let implementation: Money | 'custom' = { amount: 0, currency: 'NGN' };

  const implSource = facility?.implementation ?? tier?.implementation ?? pricing.fromImplementation;
  if (implSource === 'custom' || implSource === undefined) {
    requiresConsultation = true;
    implementation = 'custom';
    lines.push({
      id: 'implementation',
      label: 'Implementation',
      amount: 'custom',
      cadence: 'one_time',
    });
  } else if (isMoney(implSource)) {
    implementation = implSource;
    lines.push({
      id: 'implementation',
      label: 'Implementation',
      amount: implSource,
      cadence: 'one_time',
    });
  }

  if (!tier || tier.monthly === 'custom' || tier.enterpriseOnly) {
    requiresConsultation = true;
    monthly = 'custom';
    lines.push({
      id: 'subscription',
      label: tier ? `${tier.name} subscription` : 'Subscription',
      amount: 'custom',
      cadence: 'monthly',
    });
  } else {
    const branchCount = Math.max(1, input.branchCount);
    let subTotal: Money = { amount: 0, currency: tier.monthly.currency };
    for (let i = 0; i < branchCount; i += 1) {
      const mult = branchMultiplier(pricing, i);
      const lineAmount: Money = {
        amount: Math.round(tier.monthly.amount * mult),
        currency: tier.monthly.currency,
      };
      subTotal = addMoney(subTotal, lineAmount);
      lines.push({
        id: `subscription-branch-${i + 1}`,
        label:
          branchCount === 1
            ? `${tier.name} subscription`
            : `${tier.name} , branch ${i + 1}`,
        amount: lineAmount,
        cadence: 'monthly',
      });
    }
    monthly = subTotal;
  }

  for (const moduleId of input.moduleIds) {
    const mod = pricing.modules.find((m) => m.id === moduleId);
    if (!mod) continue;
    if (mod.monthly === 'custom') {
      requiresConsultation = true;
      lines.push({
        id: `module-${mod.id}`,
        label: mod.name,
        amount: 'custom',
        cadence: 'monthly',
      });
      continue;
    }
    lines.push({
      id: `module-${mod.id}`,
      label: mod.unitLabel ? `${mod.name} (${mod.unitLabel})` : mod.name,
      amount: mod.monthly,
      cadence: 'monthly',
    });
    if (isMoney(monthly)) {
      monthly = addMoney(monthly, mod.monthly);
    }
  }

  if (support) {
    lines.push({
      id: `support-${support.id}`,
      label: `${support.name} support`,
      amount: support.monthly,
      cadence: 'monthly',
    });
    if (isMoney(support.monthly) && isMoney(monthly)) {
      monthly = addMoney(monthly, support.monthly);
    }
  }

  return {
    productId: input.productId,
    status: pricing.status,
    disclaimer: pricing.disclaimer,
    lines,
    implementationTotal: implementation,
    monthlyTotal: monthly,
    requiresConsultation,
  };
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatFromPrice(pricing: ProductPricing): string {
  return `from ${formatNaira(pricing.fromMonthly.amount)}/mo`;
}
