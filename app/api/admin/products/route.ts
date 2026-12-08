import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import { listCatalogueProducts } from '@/lib/commerce/pricing/repository';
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

/** Admin product catalogue. */
export async function GET() {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error: 'DATABASE_URL is not configured',
        hint: 'Copy .env.example to .env, set DATABASE_URL, then run prisma db init && npm run db:seed',
      },
      { status: 503 },
    );
  }

  try {
    const products = await listCatalogueProducts();
    return NextResponse.json({
      currencyDefault: 'NGN',
      products: products.map((product) => ({
        id: product.id,
        name: product.name,
        slug: product.slug,
        family: product.family,
        category: product.category,
        industryLabel: product.industryLabel,
        tagline: product.tagline,
        description: product.description,
        appDomain: product.appDomain,
        available: product.available,
        filterTags: product.filterTags,
      })),
    });
  } catch (error) {
    console.error('admin/products', error);
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}

/** Toggle availability or update catalogue fields. */
export async function PATCH(request: Request) {
  const unauthorized = await guard();
  if (unauthorized) return unauthorized;

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured' }, { status: 503 });
  }

  let body: { id?: string; available?: boolean; tagline?: string; description?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body.id) {
    return NextResponse.json({ error: 'id is required.' }, { status: 400 });
  }

  const existing = await db.orm.public.FleetProduct.where({ id: body.id }).first();
  if (!existing) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  const update: {
    available?: boolean;
    tagline?: string;
    description?: string;
  } = {};
  if (typeof body.available === 'boolean') update.available = body.available;
  if (typeof body.tagline === 'string') update.tagline = body.tagline.trim();
  if (typeof body.description === 'string') update.description = body.description.trim();

  if (!Object.keys(update).length) {
    return NextResponse.json({ error: 'No updatable fields provided.' }, { status: 400 });
  }

  await db.orm.public.FleetProduct.where({ id: body.id }).update(update);
  const product = await db.orm.public.FleetProduct.where({ id: body.id }).first();
  return NextResponse.json({ product });
}
