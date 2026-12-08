import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import {
  EnquiryError,
  listEnquiries,
  serializeEnquiry,
  updateEnquiryStatus,
  type EnquiryStatus,
} from '@/lib/commerce/enquiries';
import { isDatabaseConfigured } from '@/prisma/db';

const STATUSES: EnquiryStatus[] = ['new', 'reviewing', 'closed'];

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
    const rows = await listEnquiries();
    return NextResponse.json({
      enquiries: rows.map((row) => serializeEnquiry(row)),
    });
  } catch (error) {
    if (error instanceof EnquiryError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/enquiries', error);
    return NextResponse.json({ error: 'Failed to load enquiries' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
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

  let body: { id?: string; status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  if (!body.id || !body.status || !STATUSES.includes(body.status as EnquiryStatus)) {
    return NextResponse.json(
      { error: `id and status (${STATUSES.join('|')}) are required.` },
      { status: 400 },
    );
  }

  try {
    const row = await updateEnquiryStatus(body.id, body.status as EnquiryStatus);
    if (!row) {
      return NextResponse.json({ error: 'Enquiry not found' }, { status: 404 });
    }
    return NextResponse.json({ enquiry: serializeEnquiry(row) });
  } catch (error) {
    if (error instanceof EnquiryError) {
      const status = error.code === 'NOT_FOUND' ? 404 : 400;
      return NextResponse.json({ error: error.message }, { status });
    }
    console.error('admin/enquiries PATCH', error);
    return NextResponse.json({ error: 'Failed to update enquiry' }, { status: 500 });
  }
}
