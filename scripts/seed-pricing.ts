/**
 * Seed fleet products + pricing catalogue from lib/commerce seeds into Postgres.
 *
 * Usage:
 *   DATABASE_URL=... npx tsx scripts/seed-pricing.ts
 */
import 'dotenv/config';
import { FLEET } from '../lib/commerce/catalogue';
import { listProductPricing } from '../lib/commerce/pricing/engine';
import type { Money, ProductPricing } from '../lib/commerce/pricing/types';
import { db, isDatabaseConfigured } from '../prisma/db';

function isMoney(value: Money | 'custom' | 'included' | undefined): value is Money {
  return typeof value === 'object' && value !== null && 'amount' in value;
}

async function seedProduct(pricing: ProductPricing) {
  const product = FLEET.find((p) => p.id === pricing.productId);
  if (!product) {
    console.warn(`Skipping pricing for unknown product ${pricing.productId}`);
    return;
  }

  await db.orm.public.FleetProduct.upsert({
    create: {
      id: product.id,
      name: product.name,
      slug: product.slug,
      family: product.family,
      category: product.category,
      industryLabel: product.industryLabel,
      tagline: product.tagline,
      description: product.description,
      appDomain: product.appDomain ?? null,
      available: product.available,
      filterTags: product.filterTags,
    },
    update: {
      name: product.name,
      slug: product.slug,
      family: product.family,
      category: product.category,
      industryLabel: product.industryLabel,
      tagline: product.tagline,
      description: product.description,
      appDomain: product.appDomain ?? null,
      available: product.available,
      filterTags: product.filterTags,
    },
  });

  const existing = await db.orm.public.ProductPricing.where({
    productId: product.id,
  }).first();

  const fromImplCustom = pricing.fromImplementation === undefined;
  const payload = {
    status: pricing.status,
    disclaimer: pricing.disclaimer ?? null,
    currency: 'NGN' as const,
    fromMonthlyAmount: pricing.fromMonthly.amount,
    fromMonthlyCurrency: pricing.fromMonthly.currency,
    fromImplementationAmount: isMoney(pricing.fromImplementation)
      ? pricing.fromImplementation.amount
      : null,
    fromImplementationCurrency: isMoney(pricing.fromImplementation)
      ? pricing.fromImplementation.currency
      : 'NGN',
    fromImplementationCustom: fromImplCustom,
    branchMultipliers: pricing.branchDiscount?.multipliers ?? null,
    subsequentMultiplier: pricing.branchDiscount?.subsequentMultiplier ?? null,
  };

  let pricingId: string;
  let version: number;

  if (existing) {
    version = existing.version + 1;
    await db.orm.public.ProductPricing.where({ id: existing.id }).update({
      ...payload,
      version,
    });
    pricingId = existing.id;

    await db.orm.public.PricingTier.where({ pricingId }).deleteAll();
    await db.orm.public.PricingModule.where({ pricingId }).deleteAll();
    await db.orm.public.PricingSupportPlan.where({ pricingId }).deleteAll();
    await db.orm.public.PricingFacilityOption.where({ pricingId }).deleteAll();
  } else {
    version = 1;
    const created = await db.orm.public.ProductPricing.create({
      productId: product.id,
      ...payload,
      version,
    });
    pricingId = created.id;
  }

  for (const [index, tier] of pricing.tiers.entries()) {
    await db.orm.public.PricingTier.create({
      pricingId,
      tierKey: tier.id,
      name: tier.name,
      monthlyAmount: isMoney(tier.monthly) ? tier.monthly.amount : null,
      monthlyCurrency: isMoney(tier.monthly) ? tier.monthly.currency : 'NGN',
      monthlyCustom: tier.monthly === 'custom',
      implementationAmount: isMoney(tier.implementation) ? tier.implementation.amount : null,
      implementationCurrency: isMoney(tier.implementation)
        ? tier.implementation.currency
        : 'NGN',
      implementationCustom:
        tier.implementation === undefined ? null : tier.implementation === 'custom',
      features: tier.features,
      enterpriseOnly: Boolean(tier.enterpriseOnly),
      sortOrder: index,
    });
  }

  for (const [index, mod] of pricing.modules.entries()) {
    await db.orm.public.PricingModule.create({
      pricingId,
      moduleKey: mod.id,
      name: mod.name,
      monthlyAmount: isMoney(mod.monthly) ? mod.monthly.amount : null,
      monthlyCurrency: isMoney(mod.monthly) ? mod.monthly.currency : 'NGN',
      monthlyCustom: mod.monthly === 'custom',
      unitLabel: mod.unitLabel ?? null,
      sortOrder: index,
    });
  }

  for (const [index, plan] of pricing.support.entries()) {
    await db.orm.public.PricingSupportPlan.create({
      pricingId,
      supportKey: plan.id,
      name: plan.name,
      monthlyAmount: isMoney(plan.monthly) ? plan.monthly.amount : null,
      monthlyCurrency: isMoney(plan.monthly) ? plan.monthly.currency : 'NGN',
      monthlyIncluded: plan.monthly === 'included',
      sortOrder: index,
    });
  }

  for (const [index, facility] of (pricing.facilityOptions ?? []).entries()) {
    await db.orm.public.PricingFacilityOption.create({
      pricingId,
      facilityKey: facility.id,
      label: facility.label,
      description: facility.description ?? null,
      implementationAmount: isMoney(facility.implementation)
        ? facility.implementation.amount
        : null,
      implementationCurrency: isMoney(facility.implementation)
        ? facility.implementation.currency
        : 'NGN',
      implementationCustom: facility.implementation === 'custom',
      suggestedTierKey: facility.suggestedTierId ?? null,
      sortOrder: index,
    });
  }

  console.log(`Seeded ${product.id} (catalogue v${version})`);
}

async function main() {
  if (!isDatabaseConfigured()) {
    throw new Error('Set DATABASE_URL before seeding.');
  }

  const all = listProductPricing();
  for (const pricing of all) {
    await seedProduct(pricing);
  }

  console.log(`Done — ${all.length} product pricing rows.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.close();
  });
