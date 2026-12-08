import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import { getProductById } from '@/lib/commerce/catalogue';
import { listCustomersFromOrders, OrderError } from '@/lib/commerce/orders';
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
    const customers = await listCustomersFromOrders();
    return NextResponse.json({
      customers: customers.map((customer) => ({
        ...customer,
        products: customer.productIds.map(
          (id) => getProductById(id)?.name ?? id,
        ),
      })),
    });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/customers', error);
    return NextResponse.json({ error: 'Failed to load customers' }, { status: 500 });
  }
}
