import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import {
  DEPLOYMENT_STATUSES,
  ProvisioningError,
  serializeDeployment,
  updateDeploymentStatus,
  type DeploymentStatus,
} from '@/lib/commerce/provisioning';
import { isDatabaseConfigured } from '@/prisma/db';

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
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
  let body: { status?: string; notes?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body.status || !DEPLOYMENT_STATUSES.includes(body.status as DeploymentStatus)) {
    return NextResponse.json(
      { error: `status must be one of: ${DEPLOYMENT_STATUSES.join(', ')}` },
      { status: 400 },
    );
  }

  try {
    const job = await updateDeploymentStatus(
      id,
      body.status as DeploymentStatus,
      body.notes,
    );
    return NextResponse.json({ deployment: serializeDeployment(job) });
  } catch (error) {
    if (error instanceof ProvisioningError) {
      const status = error.code === 'NOT_FOUND' ? 404 : 400;
      return NextResponse.json({ error: error.message }, { status });
    }
    console.error('admin/deployments/[id]', error);
    return NextResponse.json({ error: 'Failed to update deployment' }, { status: 500 });
  }
}
