import { db, isDatabaseConfigured } from '@/prisma/db';
import { getProductPricing as getSeedPricing, listProductPricing as listSeedPricing } from './engine';
import { mapDbPricingToProductPricing } from './map';
import type { ProductPricing } from './types';

export type CataloguePricing = ProductPricing & { catalogueVersion: number };

function withVersion(pricing: ProductPricing, version = 1): CataloguePricing {
  return { ...pricing, catalogueVersion: version };
}

async function loadPricingRow(productId: string) {
  return db.orm.public.ProductPricing.where({ productId })
    .include('tiers', (tiers) => tiers.orderBy((t) => t.sortOrder.asc()))
    .include('modules', (modules) => modules.orderBy((m) => m.sortOrder.asc()))
    .include('support', (support) => support.orderBy((s) => s.sortOrder.asc()))
    .include('facilities', (facilities) => facilities.orderBy((f) => f.sortOrder.asc()))
    .first();
}

export async function listCatalogueProducts() {
  if (!isDatabaseConfigured()) {
    throw new Error('DATABASE_URL is not configured.');
  }
  return db.orm.public.FleetProduct.orderBy((p) => p.name.asc()).all();
}

export async function getCatalogueProduct(idOrSlug: string) {
  if (!isDatabaseConfigured()) {
    throw new Error('DATABASE_URL is not configured.');
  }
  const byId = await db.orm.public.FleetProduct.where({ id: idOrSlug }).first();
  if (byId) return byId;
  return db.orm.public.FleetProduct.where({ slug: idOrSlug }).first();
}

export async function getCataloguePricing(
  productId: string,
): Promise<CataloguePricing | undefined> {
  if (!isDatabaseConfigured()) {
    const seed = getSeedPricing(productId);
    return seed ? withVersion(seed) : undefined;
  }

  try {
    const row = await loadPricingRow(productId);
    if (!row) {
      const seed = getSeedPricing(productId);
      return seed ? withVersion(seed) : undefined;
    }
    return mapDbPricingToProductPricing(row);
  } catch {
    const seed = getSeedPricing(productId);
    return seed ? withVersion(seed) : undefined;
  }
}

export async function listCataloguePricing(): Promise<CataloguePricing[]> {
  if (!isDatabaseConfigured()) {
    return listSeedPricing().map((p) => withVersion(p));
  }

  try {
    const rows = await db.orm.public.ProductPricing.include('tiers')
      .include('modules')
      .include('support')
      .include('facilities')
      .all();
    if (!rows.length) {
      return listSeedPricing().map((p) => withVersion(p));
    }
    return rows.map((row) => mapDbPricingToProductPricing(row));
  } catch {
    return listSeedPricing().map((p) => withVersion(p));
  }
}
