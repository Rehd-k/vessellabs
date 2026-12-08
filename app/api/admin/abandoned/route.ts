import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import {
  AbandonedError,
  listAbandonedConfigurations,
  serializeAbandoned,
} from '@/lib/commerce/abandoned';
import { getProductById } from '@/lib/commerce/catalogue';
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
    const rows = await listAbandonedConfigurations();
    return NextResponse.json({
      abandoned: rows.map((row) => ({
        ...serializeAbandoned(row),
        productName: getProductById(row.productId)?.name ?? row.productId,
      })),
    });
  } catch (error) {
    if (error instanceof AbandonedError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/abandoned', error);
    return NextResponse.json({ error: 'Failed to load abandoned configurations' }, { status: 500 });
  }
}
