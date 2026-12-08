import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import { listCataloguePricing } from '@/lib/commerce/pricing/repository';
import { db, isDatabaseConfigured } from '@/prisma/db';

async function guard() {
  try {
    await requireAdminSession();
    return null;
  } catch (error) {
    if (error instanceof AdminAuthError) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    throw error;
  }
}

/** Admin pricing index across the fleet. */
export async function GET() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'DATABASE_URL is not configured' },
      { status: 503 },
    );
  }

  try {
    const pricing = await listCataloguePricing();
    return NextResponse.json({
      currencyDefault: 'NGN',
      items: pricing.map((item) => ({
        productId: item.productId,
        status: item.status,
        catalogueVersion: item.catalogueVersion,
        fromMonthly: item.fromMonthly,
        fromImplementation: item.fromImplementation ?? null,
        tierCount: item.tiers.length,
        moduleCount: item.modules.length,
        supportCount: item.support.length,
        facilityCount: item.facilityOptions?.length ?? 0,
      })),
    });
  } catch (error) {
    console.error('admin/pricing', error);
    return NextResponse.json({ error: 'Failed to load pricing' }, { status: 500 });
  }
}

/** Update pricing metadata; bumps catalogue version so quotes stay frozen. */
export async function PATCH(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured' }, { status: 503 });
  }

  let body: {
    productId?: string;
    status?: 'documented' | 'proposed' | 'enterprise';
    disclaimer?: string | null;
    amounts?: Array<{
      kind: 'tier' | 'module';
      id: string;
      monthlyAmount: number | null;
      monthlyCustom: boolean;
    }>;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body.productId) {
    return NextResponse.json({ error: 'productId is required.' }, { status: 400 });
  }

  const row = await db.orm.public.ProductPricing.where({
    productId: body.productId,
  }).first();
  if (!row) {
    return NextResponse.json({ error: 'Pricing not found' }, { status: 404 });
  }

  const update: {
    status?: 'documented' | 'proposed' | 'enterprise';
    disclaimer?: string | null;
    version: number;
  } = { version: row.version + 1 };

  if (body.status) update.status = body.status;
  if (body.disclaimer !== undefined) {
    update.disclaimer = body.disclaimer?.trim() || null;
  }

  await db.orm.public.ProductPricing.where({ id: row.id }).update(update);

  if (Array.isArray(body.amounts)) {
    for (const amount of body.amounts) {
      if (!amount?.id || (amount.kind !== 'tier' && amount.kind !== 'module')) continue;
      const monthlyCustom = Boolean(amount.monthlyCustom);
      const monthlyAmount =
        monthlyCustom || amount.monthlyAmount == null
          ? null
          : Math.max(0, Math.round(amount.monthlyAmount));
      if (amount.kind === 'tier') {
        await db.orm.public.PricingTier.where({
          pricingId: row.id,
          tierKey: amount.id,
        }).update({
          monthlyCustom,
          monthlyAmount,
        });
      } else {
        await db.orm.public.PricingModule.where({
          pricingId: row.id,
          moduleKey: amount.id,
        }).update({
          monthlyCustom,
          monthlyAmount,
        });
      }
    }
  }

  const next = await db.orm.public.ProductPricing.where({ id: row.id }).first();
  return NextResponse.json({
    productId: next?.productId,
    status: next?.status,
    disclaimer: next?.disclaimer,
    catalogueVersion: next?.version,
  });
}
