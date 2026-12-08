import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import {
  getCataloguePricing,
  getCatalogueProduct,
} from '@/lib/commerce/pricing/repository';
import { isDatabaseConfigured } from '@/prisma/db';

type Params = { params: Promise<{ id: string }> };

/** Admin-readable tiers, modules, support, and facility options for one product. */
export async function GET(_request: Request, { params }: Params) {
  try {
    await requireAdminSession();
  } catch (error) {
    if (error instanceof AdminAuthError) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    throw error;
  }

  const { id } = await params;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'DATABASE_URL is not configured' },
      { status: 503 },
    );
  }

  try {
    const product = await getCatalogueProduct(id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const pricing = await getCataloguePricing(product.id);
    if (!pricing) {
      return NextResponse.json({ error: 'Pricing not found' }, { status: 404 });
    }

    return NextResponse.json({
      product: {
        id: product.id,
        name: product.name,
        slug: product.slug,
      },
      currencyDefault: 'NGN',
      catalogueVersion: pricing.catalogueVersion,
      pricing: {
        productId: pricing.productId,
        status: pricing.status,
        disclaimer: pricing.disclaimer ?? null,
        fromMonthly: pricing.fromMonthly,
        fromImplementation: pricing.fromImplementation ?? null,
        branchDiscount: pricing.branchDiscount ?? null,
        tiers: pricing.tiers,
        modules: pricing.modules,
        support: pricing.support,
        facilityOptions: pricing.facilityOptions ?? [],
      },
    });
  } catch (error) {
    console.error('admin/products/[id]/pricing', error);
    return NextResponse.json({ error: 'Failed to load pricing' }, { status: 500 });
  }
}
