/**
 * Smoke checks for the catalogue pricing engine.
 * Run: pnpm exec tsx scripts/verify-pricing.ts
 */
import { calculateQuote, getProductPricing } from '../lib/commerce/pricing/engine';

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const helty = getProductPricing('helty');
assert(helty, 'Helty pricing missing from seed catalogue');

const starter = helty.tiers.find((tier) => !tier.enterpriseOnly);
assert(starter, 'Helty needs a non-enterprise tier');

const quote = calculateQuote({
  productId: 'helty',
  tierId: starter.id,
  moduleIds: [],
  supportPlanId: helty.support[0]?.id ?? 'standard',
  branchCount: 1,
  facilityOptionId: helty.facilityOptions?.[0]?.id,
});

assert(!quote.requiresConsultation, 'Starter Helty quote should not require consultation');
assert(quote.monthlyTotal !== 'custom', 'Starter monthly total should be numeric');
assert(
  typeof quote.monthlyTotal === 'object' && quote.monthlyTotal.amount > 0,
  'Starter monthly total should be > 0',
);

const enterprise = helty.tiers.find((tier) => tier.enterpriseOnly);
if (enterprise) {
  const consult = calculateQuote({
    productId: 'helty',
    tierId: enterprise.id,
    moduleIds: [],
    supportPlanId: helty.support[0]?.id ?? 'standard',
    branchCount: 1,
  });
  assert(consult.requiresConsultation, 'Enterprise Helty should require consultation');
}

console.log('verify-pricing: ok');
