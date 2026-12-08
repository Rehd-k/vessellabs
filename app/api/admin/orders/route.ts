import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import { listOrders, OrderError, serializeOrder } from '@/lib/commerce/orders';
import { isDatabaseConfigured } from '@/prisma/db';

export async function GET() {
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

  try {
    const orders = await listOrders();
    return NextResponse.json({
      orders: orders.map((order) => serializeOrder(order)),
    });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/orders', error);
    return NextResponse.json({ error: 'Failed to load orders' }, { status: 500 });
  }
}
