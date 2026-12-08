import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import { AnalyticsError, getRevenueSnapshot } from '@/lib/commerce/analytics';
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
    const snapshot = await getRevenueSnapshot();
    return NextResponse.json(snapshot);
  } catch (error) {
    if (error instanceof AnalyticsError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/analytics/revenue', error);
    return NextResponse.json({ error: 'Failed to load revenue analytics' }, { status: 500 });
  }
}
