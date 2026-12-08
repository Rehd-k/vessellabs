import { db, isDatabaseConfigured } from '@/prisma/db';
import type { ConfiguratorDraft } from './configurator';
import { toJsonValue } from './json';

export class AbandonedError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED' | 'INVALID',
  ) {
    super(message);
    this.name = 'AbandonedError';
  }
}

/** Persist when the draft has contact info or has moved past organisation. */
export function shouldCaptureAbandoned(draft: ConfiguratorDraft): boolean {
  const hasContact = Boolean(draft.contactEmail?.trim() || draft.orgName?.trim());
  return hasContact || draft.step >= 1;
}

export async function upsertAbandonedConfiguration(input: {
  clientKey: string;
  draft: ConfiguratorDraft;
}) {
  if (!isDatabaseConfigured()) {
    throw new AbandonedError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  const { clientKey, draft } = input;
  if (!clientKey.trim() || !draft.productId) {
    throw new AbandonedError('clientKey and productId are required.', 'INVALID');
  }
  if (!shouldCaptureAbandoned(draft)) {
    return null;
  }

  const existing = await db.orm.public.AbandonedConfiguration.where({
    clientKey: clientKey.trim(),
  }).first();

  const payload = {
    productId: draft.productId,
    orgName: draft.orgName.trim() || null,
    contactEmail: draft.contactEmail.trim().toLowerCase() || null,
    draftJson: toJsonValue(draft),
    step: draft.step,
    lastSeenAt: new Date(),
  };

  if (existing) {
    await db.orm.public.AbandonedConfiguration.where({ id: existing.id }).update(payload);
    return db.orm.public.AbandonedConfiguration.where({ id: existing.id }).first();
  }

  return db.orm.public.AbandonedConfiguration.create({
    clientKey: clientKey.trim(),
    ...payload,
  });
}

export async function listAbandonedConfigurations(limit = 100) {
  if (!isDatabaseConfigured()) {
    throw new AbandonedError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  return db.orm.public.AbandonedConfiguration.orderBy((row) => row.lastSeenAt.desc())
    .limit(limit)
    .all();
}

export function serializeAbandoned(
  row: NonNullable<Awaited<ReturnType<typeof upsertAbandonedConfiguration>>>,
) {
  return {
    id: row.id,
    clientKey: row.clientKey,
    productId: row.productId,
    orgName: row.orgName,
    contactEmail: row.contactEmail,
    draft: row.draftJson,
    step: row.step,
    lastSeenAt: row.lastSeenAt,
    convertedOrderId: row.convertedOrderId,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
