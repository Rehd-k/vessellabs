import type { ProductPricing } from './types';

/**
 * Proposed Helty Pharmacy commercial model (NGN).
 * Subject to change until admin pricing backend ships.
 */
export const heltyPharmacyPricing: ProductPricing = {
  productId: 'helty-pharmacy',
  status: 'proposed',
  disclaimer: 'Proposed pricing , subject to change before public binding.',
  fromMonthly: { amount: 25_000, currency: 'NGN' },
  fromImplementation: { amount: 150_000, currency: 'NGN' },
  facilityOptions: [
    {
      id: 'starter',
      label: 'Single-location pharmacy',
      implementation: { amount: 150_000, currency: 'NGN' },
      suggestedTierId: 'starter',
    },
    {
      id: 'medium',
      label: 'Medium-volume pharmacy',
      implementation: { amount: 300_000, currency: 'NGN' },
      suggestedTierId: 'standard',
    },
    {
      id: 'large',
      label: 'Large pharmacy',
      implementation: { amount: 600_000, currency: 'NGN' },
      suggestedTierId: 'professional',
    },
    {
      id: 'chain',
      label: 'Pharmacy chain',
      implementation: 'custom',
      suggestedTierId: 'enterprise',
    },
  ],
  tiers: [
    {
      id: 'starter',
      name: 'Starter',
      monthly: { amount: 25_000, currency: 'NGN' },
      implementation: { amount: 150_000, currency: 'NGN' },
      features: [
        'Sales and dispensing',
        'Drug inventory',
        'Batch and expiry tracking',
        'Unlimited users',
      ],
    },
    {
      id: 'standard',
      name: 'Standard',
      monthly: { amount: 50_000, currency: 'NGN' },
      implementation: { amount: 300_000, currency: 'NGN' },
      features: [
        'Everything in Starter',
        'Prescription management',
        'Supplier and procurement',
        'Financial reporting',
      ],
    },
    {
      id: 'professional',
      name: 'Professional',
      monthly: { amount: 100_000, currency: 'NGN' },
      implementation: { amount: 600_000, currency: 'NGN' },
      features: [
        'Everything in Standard',
        'Multi-branch stock visibility',
        'Audit trails',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: 'custom',
      implementation: 'custom',
      enterpriseOnly: true,
      features: ['Everything in Professional', 'Chain orchestration', 'Custom integrations'],
    },
  ],
  modules: [],
  support: [
    { id: 'standard', name: 'Standard', monthly: 'included' },
    { id: 'priority', name: 'Priority', monthly: { amount: 50_000, currency: 'NGN' } },
  ],
  branchDiscount: {
    multipliers: [1, 0.7],
    subsequentMultiplier: 0.5,
  },
};
