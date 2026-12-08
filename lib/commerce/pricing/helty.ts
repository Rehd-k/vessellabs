import type { ProductPricing } from './types';

/** Documented Helty commercial model (NGN). */
export const heltyPricing: ProductPricing = {
  productId: 'helty',
  status: 'documented',
  fromMonthly: { amount: 50_000, currency: 'NGN' },
  fromImplementation: { amount: 500_000, currency: 'NGN' },
  facilityOptions: [
    {
      id: 'clinic-1-5',
      label: 'Clinic, 1–5 beds',
      implementation: { amount: 500_000, currency: 'NGN' },
      suggestedTierId: 'clinic',
    },
    {
      id: 'small-5-20',
      label: 'Small hospital, 5–20 beds',
      implementation: { amount: 1_200_000, currency: 'NGN' },
      suggestedTierId: 'standard',
    },
    {
      id: 'medium-20-80',
      label: 'Medium hospital, 20–80 beds',
      implementation: { amount: 3_000_000, currency: 'NGN' },
      suggestedTierId: 'professional',
    },
    {
      id: 'large-80-plus',
      label: 'Large hospital, 80+ beds',
      implementation: 'custom',
      suggestedTierId: 'enterprise',
    },
  ],
  tiers: [
    {
      id: 'clinic',
      name: 'Clinic',
      monthly: { amount: 50_000, currency: 'NGN' },
      features: ['Patient records', 'Appointments', 'Billing basics', 'Unlimited users'],
    },
    {
      id: 'standard',
      name: 'Standard',
      monthly: { amount: 120_000, currency: 'NGN' },
      features: ['Everything in Clinic', 'Ward management', 'Pharmacy link', 'Reporting'],
    },
    {
      id: 'professional',
      name: 'Professional',
      monthly: { amount: 250_000, currency: 'NGN' },
      features: ['Everything in Standard', 'Advanced analytics', 'Multi-department workflows'],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      monthly: 'custom',
      implementation: 'custom',
      enterpriseOnly: true,
      features: ['Everything in Professional', 'Custom integrations', 'Dedicated success'],
    },
  ],
  modules: [
    { id: 'telemedicine', name: 'Telemedicine', monthly: { amount: 50_000, currency: 'NGN' } },
    { id: 'theatre', name: 'Theatre Management', monthly: { amount: 40_000, currency: 'NGN' } },
    { id: 'icu', name: 'ICU', monthly: { amount: 35_000, currency: 'NGN' } },
    { id: 'radiology', name: 'Radiology', monthly: { amount: 30_000, currency: 'NGN' } },
    { id: 'patient-app', name: 'Patient Mobile App', monthly: { amount: 50_000, currency: 'NGN' } },
    { id: 'hr-payroll', name: 'HR & Payroll', monthly: { amount: 30_000, currency: 'NGN' } },
    { id: 'blood-bank', name: 'Blood Bank', monthly: { amount: 25_000, currency: 'NGN' } },
    { id: 'inventory', name: 'Inventory & Procurement', monthly: { amount: 25_000, currency: 'NGN' } },
    { id: 'ambulance', name: 'Ambulance Management', monthly: { amount: 20_000, currency: 'NGN' } },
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
