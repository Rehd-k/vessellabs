import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import { getOrderById, OrderError, serializeOrder } from '@/lib/commerce/orders';
import { isDatabaseConfigured } from '@/prisma/db';

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    await requireAdminSession();
  } catch (error) {
    if (error instanceof AdminAuthError) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    throw error;
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured' }, { status: 503 });
  }

  const { id } = await params;

  try {
    const order = await getOrderById(id);
    return NextResponse.json({ order: serializeOrder(order) });
  } catch (error) {
    if (error instanceof OrderError) {
      const status = error.code === 'NOT_FOUND' ? 404 : 400;
      return NextResponse.json({ error: error.message }, { status });
    }
    console.error('admin/orders/[id]', error);
    return NextResponse.json({ error: 'Failed to load order' }, { status: 500 });
  }
}
