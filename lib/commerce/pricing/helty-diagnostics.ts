import type { ProductPricing } from './types';

/** Documented Helty Diagnostics commercial model (NGN). */
export const heltyDiagnosticsPricing: ProductPricing = {
  productId: 'helty-diagnostics',
  status: 'documented',
  fromMonthly: { amount: 40_000, currency: 'NGN' },
  fromImplementation: { amount: 200_000, currency: 'NGN' },
  facilityOptions: [
    {
      id: 'collection',
      label: 'Collection centre',
      implementation: { amount: 200_000, currency: 'NGN' },
      suggestedTierId: 'basic',
    },
    {
      id: 'standard-centre',
      label: 'Standard diagnostic centre',
      description: 'Laboratory with ultrasound / X-ray',
      implementation: { amount: 500_000, currency: 'NGN' },
      suggestedTierId: 'standard',
    },
    {
      id: 'advanced',
      label: 'Advanced diagnostic centre',
      description: 'CT / MRI capable facility',
      implementation: { amount: 1_200_000, currency: 'NGN' },
      suggestedTierId: 'professional',
    },
    {
      id: 'network',
      label: 'Diagnostic network',
      implementation: 'custom',
      suggestedTierId: 'enterprise',
    },
  ],
  tiers: [
    {
      id: 'basic',
      name: 'Basic',
      monthly: { amount: 40_000, currency: 'NGN' },
      features: ['Sample registration', 'Result entry', 'Basic reporting', 'Unlimited users'],
    },
    {
      id: 'standard',
      name: 'Standard',
      monthly: { amount: 80_000, currency: 'NGN' },
      features: ['Everything in Basic', 'Imaging workflows', 'Billing', 'Branch-ready'],
    },
    {
      id: 'professional',
      name: 'Professional',
      monthly: { amount: 150_000, currency: 'NGN' },
      features: ['Everything in Standard', 'Advanced analytics', 'HMO-ready billing'],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: 'custom',
      implementation: 'custom',
      enterpriseOnly: true,
      features: ['Everything in Professional', 'Network orchestration', 'Custom integrations'],
    },
  ],
  modules: [
    { id: 'ris', name: 'RIS', monthly: { amount: 40_000, currency: 'NGN' } },
    { id: 'pacs', name: 'PACS/DICOM', monthly: { amount: 50_000, currency: 'NGN' } },
    {
      id: 'machine-iface',
      name: 'Machine interfacing',
      monthly: { amount: 35_000, currency: 'NGN' },
      unitLabel: 'per machine',
    },
    { id: 'b2b-hmo', name: 'B2B/HMO billing', monthly: { amount: 30_000, currency: 'NGN' } },
    { id: 'home-collection', name: 'Home sample collection', monthly: { amount: 25_000, currency: 'NGN' } },
    { id: 'patient-app', name: 'Patient mobile app', monthly: { amount: 50_000, currency: 'NGN' } },
    { id: 'hr-payroll', name: 'HR & Payroll', monthly: { amount: 30_000, currency: 'NGN' } },
  ],
  support: [
    { id: 'standard', name: 'Standard', monthly: 'included' },
    { id: 'priority', name: 'Priority', monthly: { amount: 50_000, currency: 'NGN' } },
    { id: 'enterprise', name: 'Enterprise', monthly: { amount: 150_000, currency: 'NGN' } },
  ],
  branchDiscount: {
    multipliers: [1, 0.7],
    subsequentMultiplier: 0.5,
  },
};
