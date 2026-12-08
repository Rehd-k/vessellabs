import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import {
  listDeployments,
  ProvisioningError,
  serializeDeployment,
} from '@/lib/commerce/provisioning';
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
    const jobs = await listDeployments();
    return NextResponse.json({
      deployments: jobs.map((job) => serializeDeployment(job)),
    });
  } catch (error) {
    if (error instanceof ProvisioningError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/deployments', error);
    return NextResponse.json({ error: 'Failed to load deployments' }, { status: 500 });
  }
}
