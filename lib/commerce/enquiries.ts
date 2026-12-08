import { db, isDatabaseConfigured } from '@/prisma/db';
import { or } from '@prisma/orm-postgres/orm-client';
import { toJsonValue } from './json';

export type EnquirySource = 'contact' | 'demo' | 'consultation';
export type EnquiryStatus = 'new' | 'reviewing' | 'closed';

export class EnquiryError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED' | 'NOT_FOUND' | 'INVALID',
  ) {
    super(message);
    this.name = 'EnquiryError';
  }
}

export interface CreateEnquiryInput {
  source: EnquirySource;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject?: string;
  productId?: string;
  productSlug?: string;
  message?: string;
  meta?: Record<string, unknown>;
}

export async function createEnquiry(input: CreateEnquiryInput) {
  if (!isDatabaseConfigured()) {
    throw new EnquiryError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  if (!input.name.trim() || !input.email.trim()) {
    throw new EnquiryError('Name and email are required.', 'INVALID');
  }

  return db.orm.public.Enquiry.create({
    source: input.source,
    status: 'new',
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: input.phone?.trim() || null,
    company: input.company?.trim() || null,
    subject: input.subject?.trim() || null,
    productId: input.productId?.trim() || null,
    productSlug: input.productSlug?.trim() || null,
    message: input.message?.trim() || null,
    metaJson: input.meta ? toJsonValue(input.meta) : null,
  });
}

export async function listEnquiries(limit = 100) {
  if (!isDatabaseConfigured()) {
    throw new EnquiryError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  return db.orm.public.Enquiry.orderBy((e) => e.createdAt.desc())
    .limit(limit)
    .all();
}

export async function countOpenEnquiries() {
  if (!isDatabaseConfigured()) {
    throw new EnquiryError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const result = await db.orm.public.Enquiry
    .where((enquiry) =>
      or(enquiry.status.eq('new'), enquiry.status.eq('reviewing')),
    )
    .aggregate((aggregate) => ({ count: aggregate.count() }));

  return result.count;
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
  if (!isDatabaseConfigured()) {
    throw new EnquiryError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  const existing = await db.orm.public.Enquiry.where({ id }).first();
  if (!existing) throw new EnquiryError('Enquiry not found.', 'NOT_FOUND');
  await db.orm.public.Enquiry.where({ id }).update({ status });
  return db.orm.public.Enquiry.where({ id }).first();
}

export function serializeEnquiry(row: Awaited<ReturnType<typeof createEnquiry>>) {
  return {
    id: row.id,
    source: row.source,
    status: row.status,
    name: row.name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    subject: row.subject,
    productId: row.productId,
    productSlug: row.productSlug,
    message: row.message,
    meta: row.metaJson,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
