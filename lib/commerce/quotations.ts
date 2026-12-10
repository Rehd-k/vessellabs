import { db, isDatabaseConfigured } from '@/prisma/db';
import { calculateQuote } from './pricing/engine';
import { getCataloguePricing } from './pricing/repository';
import type { Money, QuoteInput, QuoteLine, QuoteResult } from './pricing/types';

export class QuotationError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED' | 'NOT_FOUND' | 'IMMUTABLE' | 'INVALID',
  ) {
    super(message);
    this.name = 'QuotationError';
  }
}

export interface CreateQuotationRequest {
  input: QuoteInput;
  orgName?: string;
  contactEmail?: string;
  status?: 'draft' | 'proposed';
}

function isMoney(value: Money | 'custom' | 'included'): value is Money {
  return typeof value === 'object' && value !== null && 'amount' in value;
}

function lineAmountFields(amount: QuoteLine['amount']) {
  if (amount === 'custom') {
    return { amountKind: 'custom' as const, amount: null, currency: 'NGN' as const };
  }
  if (amount === 'included') {
    return { amountKind: 'included' as const, amount: null, currency: 'NGN' as const };
  }
  return {
    amountKind: 'money' as const,
    amount: amount.amount,
    currency: amount.currency,
  };
}

function totalFields(total: Money | 'custom') {
  if (total === 'custom') {
    return { amount: null as number | null, custom: true };
  }
  return { amount: total.amount, custom: false };
}

function makePublicId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `VQ-${stamp}-${rand}`;
}

type JsonPrimitive = string | number | boolean | null;
type JsonValue = JsonPrimitive | { readonly [key: string]: JsonValue } | readonly JsonValue[];

function toJsonValue(value: unknown): JsonValue {
  return JSON.parse(JSON.stringify(value)) as JsonValue;
}

export async function createQuotation(request: CreateQuotationRequest) {
  if (!isDatabaseConfigured()) {
    throw new QuotationError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const catalogue = await getCataloguePricing(request.input.productId);
  if (!catalogue) {
    throw new QuotationError('Unknown product for quotation.', 'INVALID');
  }

  const quote: QuoteResult = calculateQuote(request.input, catalogue);
  const impl = totalFields(quote.implementationTotal);
  const monthly = totalFields(quote.monthlyTotal);
  const publicId = makePublicId();
  const status = request.status ?? 'draft';

  const { catalogueVersion, ...pricingSnapshot } = catalogue;

  return db.transaction(async (tx) => {
    const pricingRow = await tx.orm.public.ProductPricing.where({
      productId: request.input.productId,
    }).first();

    const inputJson = toJsonValue(request.input);
    const pricingSnapshotJson = toJsonValue({
      ...pricingSnapshot,
      catalogueVersion,
      pricingRowId: pricingRow?.id ?? null,
    });

    const quotation = await tx.orm.public.Quotation.create({
      publicId,
      documentVersion: 1,
      status,
      productId: request.input.productId,
      currency: 'NGN',
      orgName: request.orgName ?? null,
      contactEmail: request.contactEmail ?? null,
      inputJson,
      requiresConsultation: quote.requiresConsultation,
      implementationTotalAmount: impl.amount,
      implementationTotalCustom: impl.custom,
      monthlyTotalAmount: monthly.amount,
      monthlyTotalCustom: monthly.custom,
      catalogueVersion,
      pricingId: pricingRow?.id ?? null,
      disclaimer: quote.disclaimer ?? null,
      pricingSnapshot: pricingSnapshotJson,
    });

    for (const [index, line] of quote.lines.entries()) {
      const fields = lineAmountFields(line.amount);
      await tx.orm.public.QuotationLine.create({
        quotationId: quotation.id,
        lineKey: line.id,
        label: line.label,
        amountKind: fields.amountKind,
        amount: fields.amount,
        currency: fields.currency,
        cadence: line.cadence,
        sortOrder: index,
      });
    }

    const saved = await tx.orm.public.Quotation.where({ id: quotation.id })
      .include('lines', (lines) => lines.orderBy((l) => l.sortOrder.asc()))
      .first();

    if (!saved) {
      throw new QuotationError('Quotation not found after create.', 'NOT_FOUND');
    }
    return saved;
  });
}

export async function getQuotationById(id: string) {
  if (!isDatabaseConfigured()) {
    throw new QuotationError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const quotation = await db.orm.public.Quotation.where({ id })
    .include('lines', (lines) => lines.orderBy((l) => l.sortOrder.asc()))
    .first();

  if (!quotation) {
    throw new QuotationError('Quotation not found.', 'NOT_FOUND');
  }
  return quotation;
}

export async function getQuotationByPublicId(publicId: string) {
  if (!isDatabaseConfigured()) {
    throw new QuotationError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const quotation = await db.orm.public.Quotation.where({ publicId })
    .include('lines', (lines) => lines.orderBy((l) => l.sortOrder.asc()))
    .first();

  if (!quotation) {
    throw new QuotationError('Quotation not found.', 'NOT_FOUND');
  }
  return quotation;
}

/** Status-only transition. Never mutates frozen commercial amounts. */
export async function signQuotation(publicId: string) {
  if (!isDatabaseConfigured()) {
    throw new QuotationError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const existing = await getQuotationByPublicId(publicId);
  if (existing.status === 'void') {
    throw new QuotationError('Void quotations cannot be signed.', 'IMMUTABLE');
  }
  if (existing.status === 'signed') {
    return existing;
  }

  await db.orm.public.Quotation.where({ id: existing.id }).update({
    status: 'signed',
    signedAt: new Date(),
  });

  return getQuotationByPublicId(publicId);
}

export async function voidQuotation(publicId: string) {
  if (!isDatabaseConfigured()) {
    throw new QuotationError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const existing = await getQuotationByPublicId(publicId);
  if (existing.status === 'signed') {
    throw new QuotationError(
      'Signed quotations cannot be voided in place , create a superseding quote.',
      'IMMUTABLE',
    );
  }

  await db.orm.public.Quotation.where({ id: existing.id }).update({
    status: 'void',
  });

  return getQuotationByPublicId(publicId);
}

export function serializeQuotation(
  quotation: Awaited<ReturnType<typeof getQuotationById>>,
) {
  return {
    id: quotation.id,
    publicId: quotation.publicId,
    documentVersion: quotation.documentVersion,
    status: quotation.status,
    productId: quotation.productId,
    currency: quotation.currency,
    orgName: quotation.orgName,
    contactEmail: quotation.contactEmail,
    input: quotation.inputJson,
    requiresConsultation: quotation.requiresConsultation,
    implementationTotal: quotation.implementationTotalCustom
      ? 'custom'
      : quotation.implementationTotalAmount != null
        ? {
            amount: quotation.implementationTotalAmount,
            currency: quotation.currency,
          }
        : null,
    monthlyTotal: quotation.monthlyTotalCustom
      ? 'custom'
      : quotation.monthlyTotalAmount != null
        ? { amount: quotation.monthlyTotalAmount, currency: quotation.currency }
        : null,
    catalogueVersion: quotation.catalogueVersion,
    disclaimer: quotation.disclaimer,
    lines: quotation.lines.map((line) => ({
      id: line.lineKey,
      label: line.label,
      amount:
        line.amountKind === 'money' && line.amount != null
          ? { amount: line.amount, currency: line.currency }
          : line.amountKind,
      cadence: line.cadence,
    })),
    createdAt: quotation.createdAt,
    signedAt: quotation.signedAt,
  };
}

export function assertMoneyLine(amount: QuoteLine['amount']): Money | null {
  return isMoney(amount) ? amount : null;
}
