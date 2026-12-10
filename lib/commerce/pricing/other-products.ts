import type { ProductPricing } from './types';

const proposed = (productId: string, monthly: number, implementation: number): ProductPricing => ({
  productId,
  status: 'proposed',
  disclaimer: 'Proposed pricing , subject to change before public binding.',
  fromMonthly: { amount: monthly, currency: 'NGN' },
  fromImplementation: { amount: implementation, currency: 'NGN' },
  tiers: [
    {
      id: 'essential',
      name: 'Essential',
      monthly: { amount: monthly, currency: 'NGN' },
      implementation: { amount: implementation, currency: 'NGN' },
      features: ['Core operations', 'Unlimited users', 'Standard support'],
    },
    {
      id: 'business',
      name: 'Business',
      monthly: { amount: Math.round(monthly * 2.4), currency: 'NGN' },
      implementation: { amount: Math.round(implementation * 2.3), currency: 'NGN' },
      features: ['Everything in Essential', 'Advanced reporting', 'Multi-location ready'],
    },
    {
      id: 'professional',
      name: 'Professional',
      monthly: { amount: Math.round(monthly * 4.8), currency: 'NGN' },
      implementation: { amount: Math.round(implementation * 5), currency: 'NGN' },
      features: ['Everything in Business', 'Integrations', 'Priority support'],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: 'custom',
      implementation: 'custom',
      enterpriseOnly: true,
      features: ['Everything in Professional', 'Custom scope', 'Dedicated success'],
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
});

/** Fixed proposed “from ₦X” seeds for non-Helty products. */
export const otherProductPricing: Record<string, ProductPricing> = {
  'avira-suite': proposed('avira-suite', 35_000, 200_000),
  'shelf-sense': proposed('shelf-sense', 25_000, 150_000),
  routeflow: proposed('routeflow', 40_000, 250_000),
  clearledger: proposed('clearledger', 30_000, 200_000),
  'super-staff': proposed('super-staff', 30_000, 200_000),
  shoppulse: proposed('shoppulse', 25_000, 150_000),
  forgeline: proposed('forgeline', 50_000, 350_000),
  estatemind: proposed('estatemind', 35_000, 200_000),
  cargopulse: proposed('cargopulse', 40_000, 250_000),
};
