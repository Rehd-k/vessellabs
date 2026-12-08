export type CurrencyCode = 'NGN' | 'USD';

export type PricingStatus = 'documented' | 'proposed' | 'enterprise';

export interface Money {
  amount: number;
  currency: CurrencyCode;
}

export interface SubscriptionTier {
  id: string;
  name: string;
  monthly: Money | 'custom';
  implementation?: Money | 'custom';
  features: string[];
  enterpriseOnly?: boolean;
}

export interface PremiumModule {
  id: string;
  name: string;
  monthly: Money | 'custom';
  unitLabel?: string;
}

export interface SupportPlan {
  id: string;
  name: string;
  monthly: Money | 'included';
}

export interface BranchDiscount {
  /** 1-based branch index → multiplier of base subscription (e.g. 0.7 = 70%) */
  multipliers: number[];
  /** Applied to branch index >= multipliers.length */
  subsequentMultiplier: number;
}

export interface FacilityScaleOption {
  id: string;
  label: string;
  description?: string;
  implementation: Money | 'custom';
  suggestedTierId?: string;
}

export interface ProductPricing {
  productId: string;
  status: PricingStatus;
  disclaimer?: string;
  facilityOptions?: FacilityScaleOption[];
  tiers: SubscriptionTier[];
  modules: PremiumModule[];
  support: SupportPlan[];
  branchDiscount?: BranchDiscount;
  fromMonthly: Money;
  fromImplementation?: Money;
}

export interface QuoteLine {
  id: string;
  label: string;
  amount: Money | 'custom' | 'included';
  cadence: 'one_time' | 'monthly' | 'usage';
}

export interface QuoteInput {
  productId: string;
  facilityOptionId?: string;
  tierId: string;
  moduleIds: string[];
  supportPlanId: string;
  branchCount: number;
}

export interface QuoteResult {
  productId: string;
  status: PricingStatus;
  disclaimer?: string;
  lines: QuoteLine[];
  implementationTotal: Money | 'custom';
  monthlyTotal: Money | 'custom';
  requiresConsultation: boolean;
}
