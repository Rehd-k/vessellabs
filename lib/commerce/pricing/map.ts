import type {
  CurrencyCode,
  FacilityScaleOption,
  Money,
  PremiumModule,
  PricingStatus,
  ProductPricing,
  SubscriptionTier,
  SupportPlan,
} from './types';

function money(amount: number, currency: CurrencyCode = 'NGN'): Money {
  return { amount, currency };
}

export function mapDbPricingToProductPricing(row: {
  productId: string;
  status: PricingStatus;
  disclaimer: string | null;
  fromMonthlyAmount: number;
  fromMonthlyCurrency: CurrencyCode;
  fromImplementationAmount: number | null;
  fromImplementationCurrency: CurrencyCode | null;
  fromImplementationCustom: boolean;
  branchMultipliers: unknown;
  subsequentMultiplier: number | null;
  version?: number;
  tiers: Array<{
    tierKey: string;
    name: string;
    monthlyAmount: number | null;
    monthlyCurrency: CurrencyCode;
    monthlyCustom: boolean;
    implementationAmount: number | null;
    implementationCurrency: CurrencyCode | null;
    implementationCustom: boolean | null;
    features: unknown;
    enterpriseOnly: boolean;
    sortOrder: number;
  }>;
  modules: Array<{
    moduleKey: string;
    name: string;
    monthlyAmount: number | null;
    monthlyCurrency: CurrencyCode;
    monthlyCustom: boolean;
    unitLabel: string | null;
    sortOrder: number;
  }>;
  support: Array<{
    supportKey: string;
    name: string;
    monthlyAmount: number | null;
    monthlyCurrency: CurrencyCode;
    monthlyIncluded: boolean;
    sortOrder: number;
  }>;
  facilities: Array<{
    facilityKey: string;
    label: string;
    description: string | null;
    implementationAmount: number | null;
    implementationCurrency: CurrencyCode;
    implementationCustom: boolean;
    suggestedTierKey: string | null;
    sortOrder: number;
  }>;
}): ProductPricing & { catalogueVersion: number } {
  const tiers: SubscriptionTier[] = [...row.tiers]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((tier) => ({
      id: tier.tierKey,
      name: tier.name,
      monthly: tier.monthlyCustom
        ? 'custom'
        : money(tier.monthlyAmount ?? 0, tier.monthlyCurrency),
      implementation:
        tier.implementationCustom === true
          ? 'custom'
          : tier.implementationAmount != null
            ? money(
                tier.implementationAmount,
                tier.implementationCurrency ?? 'NGN',
              )
            : undefined,
      features: Array.isArray(tier.features) ? (tier.features as string[]) : [],
      enterpriseOnly: tier.enterpriseOnly,
    }));

  const modules: PremiumModule[] = [...row.modules]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((mod) => ({
      id: mod.moduleKey,
      name: mod.name,
      monthly: mod.monthlyCustom
        ? 'custom'
        : money(mod.monthlyAmount ?? 0, mod.monthlyCurrency),
      unitLabel: mod.unitLabel ?? undefined,
    }));

  const support: SupportPlan[] = [...row.support]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((plan) => ({
      id: plan.supportKey,
      name: plan.name,
      monthly: plan.monthlyIncluded
        ? 'included'
        : money(plan.monthlyAmount ?? 0, plan.monthlyCurrency),
    }));

  const facilityOptions: FacilityScaleOption[] = [...row.facilities]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((facility) => ({
      id: facility.facilityKey,
      label: facility.label,
      description: facility.description ?? undefined,
      implementation: facility.implementationCustom
        ? 'custom'
        : money(facility.implementationAmount ?? 0, facility.implementationCurrency),
      suggestedTierId: facility.suggestedTierKey ?? undefined,
    }));

  const multipliers = Array.isArray(row.branchMultipliers)
    ? (row.branchMultipliers as number[])
    : undefined;

  return {
    productId: row.productId,
    status: row.status,
    disclaimer: row.disclaimer ?? undefined,
    facilityOptions: facilityOptions.length ? facilityOptions : undefined,
    tiers,
    modules,
    support,
    branchDiscount:
      multipliers && row.subsequentMultiplier != null
        ? {
            multipliers,
            subsequentMultiplier: row.subsequentMultiplier,
          }
        : undefined,
    fromMonthly: money(row.fromMonthlyAmount, row.fromMonthlyCurrency),
    fromImplementation: row.fromImplementationCustom
      ? undefined
      : row.fromImplementationAmount != null
        ? money(
            row.fromImplementationAmount,
            row.fromImplementationCurrency ?? 'NGN',
          )
        : undefined,
    catalogueVersion: row.version ?? 1,
  };
}
