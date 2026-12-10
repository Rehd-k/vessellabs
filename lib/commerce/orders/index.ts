import { db, isDatabaseConfigured } from '@/prisma/db';
import { getProductById } from '../catalogue';
import { toJsonValue } from '../json';
import {
  initializePaystackTransaction,
  isPaystackConfigured,
  makePaystackReference,
  nairaToKobo,
  PaystackError,
  verifyPaystackTransaction,
} from '../paystack';
import { calculateQuote } from '../pricing/engine';
import { getCataloguePricing } from '../pricing/repository';
import type { QuoteInput, QuoteResult } from '../pricing/types';
import { createQuotation } from '../quotations';

export type OrderStatus =
  | 'draft'
  | 'awaiting_signature'
  | 'awaiting_payment'
  | 'paid'
  | 'consultation'
  | 'cancelled';

export class OrderError extends Error {
  constructor(
    message: string,
    readonly code:
      | 'NOT_CONFIGURED'
      | 'NOT_FOUND'
      | 'IMMUTABLE'
      | 'INVALID'
      | 'PAYSTACK',
  ) {
    super(message);
    this.name = 'OrderError';
  }
}

export interface OrganisationDetails {
  orgName: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  orgAddress?: string;
}

export interface CreateOrderRequest {
  input: QuoteInput;
  organisation: OrganisationDetails;
}

function makeOrderPublicId(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `VO-${stamp}-${rand}`;
}

function siteOrigin(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    process.env.VERCEL_URL?.replace(/\/$/, '')?.replace(/^/, 'https://') ||
    'http://localhost:3000'
  );
}

export async function createOrder(request: CreateOrderRequest) {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const org = request.organisation;
  if (!org.orgName.trim() || !org.contactName.trim() || !org.contactEmail.trim()) {
    throw new OrderError('Organisation name, contact name, and email are required.', 'INVALID');
  }

  const catalogue = await getCataloguePricing(request.input.productId);
  if (!catalogue) {
    throw new OrderError('Unknown product.', 'INVALID');
  }

  const quote: QuoteResult = calculateQuote(request.input, catalogue);
  let quotationId: string | null = null;

  try {
    const quotation = await createQuotation({
      input: request.input,
      orgName: org.orgName.trim(),
      contactEmail: org.contactEmail.trim().toLowerCase(),
      status: 'proposed',
    });
    quotationId = quotation.id;
  } catch {
    // Quotation persistence is best-effort; order still carries a frozen snapshot.
  }

  const order = await db.orm.public.CommerceOrder.create({
    publicId: makeOrderPublicId(),
    status: 'draft',
    productId: request.input.productId,
    quotationId,
    currency: 'NGN',
    requiresConsultation: quote.requiresConsultation,
    quoteInputJson: toJsonValue(request.input),
    quoteSnapshotJson: toJsonValue(quote),
    orgName: org.orgName.trim(),
    contactName: org.contactName.trim(),
    contactEmail: org.contactEmail.trim().toLowerCase(),
    contactPhone: org.contactPhone?.trim() || null,
    orgAddress: org.orgAddress?.trim() || null,
    implementationAmount:
      quote.implementationTotal === 'custom' ? null : quote.implementationTotal.amount,
    implementationCustom: quote.implementationTotal === 'custom',
    monthlyAmount: quote.monthlyTotal === 'custom' ? null : quote.monthlyTotal.amount,
    monthlyCustom: quote.monthlyTotal === 'custom',
  });

  return getOrderById(order.id);
}

export async function getOrderById(id: string) {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  const order = await db.orm.public.CommerceOrder.where({ id })
    .include('contract')
    .first();
  if (!order) throw new OrderError('Order not found.', 'NOT_FOUND');
  return order;
}

export async function getOrderByPublicId(publicId: string) {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  const order = await db.orm.public.CommerceOrder.where({ publicId })
    .include('contract')
    .first();
  if (!order) throw new OrderError('Order not found.', 'NOT_FOUND');
  return order;
}

export async function getOrderByPaystackReference(reference: string) {
  return db.orm.public.CommerceOrder.where({ paystackReference: reference })
    .include('contract')
    .first();
}

export async function startPaystackCheckout(publicId: string) {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  if (!isPaystackConfigured()) {
    throw new OrderError('PAYSTACK_SECRET_KEY is not configured.', 'PAYSTACK');
  }

  const order = await getOrderByPublicId(publicId);
  if (order.status === 'paid') {
    throw new OrderError('Order is already paid.', 'IMMUTABLE');
  }
  if (order.requiresConsultation || order.implementationCustom || order.implementationAmount == null) {
    throw new OrderError('This order requires consultation before payment.', 'INVALID');
  }
  if (order.contract?.status !== 'signed') {
    throw new OrderError('Contract must be signed before payment.', 'INVALID');
  }
  if (!order.contactEmail) {
    throw new OrderError('Contact email is required for payment.', 'INVALID');
  }

  const reference = makePaystackReference(order.publicId);
  const callbackUrl = `${siteOrigin()}/checkout/return?order=${encodeURIComponent(order.publicId)}`;

  try {
    const init = await initializePaystackTransaction({
      email: order.contactEmail,
      amountNaira: order.implementationAmount,
      reference,
      callbackUrl,
      metadata: {
        orderPublicId: order.publicId,
        productId: order.productId,
      },
    });

    await db.orm.public.CommerceOrder.where({ id: order.id }).update({
      status: 'awaiting_payment',
      paystackReference: init.reference,
      paystackAccessCode: init.accessCode || null,
    });

    return {
      authorizationUrl: init.authorizationUrl,
      reference: init.reference,
      amountNaira: order.implementationAmount,
    };
  } catch (error) {
    if (error instanceof PaystackError) {
      throw new OrderError(error.message, 'PAYSTACK');
    }
    throw error;
  }
}

/**
 * Apply a verified Paystack charge. Idempotent on eventKey.
 * Browser redirects must never call this without server-side verification.
 */
export async function applyVerifiedPayment(input: {
  eventKey: string;
  eventType: string;
  reference: string;
  amountKobo: number;
  currency: string;
  payload: unknown;
  paidAt?: Date | null;
}) {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const existingEvent = await db.orm.public.PaymentEvent.where({
    eventKey: input.eventKey,
  }).first();
  if (existingEvent) {
    return {
      duplicate: true as const,
      order: existingEvent.orderId ? await getOrderById(existingEvent.orderId) : null,
    };
  }

  const order = await getOrderByPaystackReference(input.reference);
  if (!order) {
    await db.orm.public.PaymentEvent.create({
      provider: 'paystack',
      eventKey: input.eventKey,
      eventType: input.eventType,
      reference: input.reference,
      orderId: null,
      success: false,
      amount: input.amountKobo,
      currency: input.currency === 'USD' ? 'USD' : 'NGN',
      payloadJson: toJsonValue(input.payload),
    });
    return { duplicate: false as const, order: null };
  }

  if (order.status === 'paid') {
    await db.orm.public.PaymentEvent.create({
      provider: 'paystack',
      eventKey: input.eventKey,
      eventType: input.eventType,
      reference: input.reference,
      orderId: order.id,
      success: true,
      amount: input.amountKobo,
      currency: input.currency === 'USD' ? 'USD' : 'NGN',
      payloadJson: toJsonValue(input.payload),
    });
    return { duplicate: false as const, order };
  }

  const expectedKobo = nairaToKobo(order.implementationAmount ?? 0);
  const amountOk = input.amountKobo === expectedKobo;
  const currencyOk = (input.currency || 'NGN').toUpperCase() === 'NGN';

  if (!amountOk || !currencyOk) {
    await db.orm.public.PaymentEvent.create({
      provider: 'paystack',
      eventKey: input.eventKey,
      eventType: input.eventType,
      reference: input.reference,
      orderId: order.id,
      success: false,
      amount: input.amountKobo,
      currency: 'NGN',
      payloadJson: toJsonValue({
        ...(typeof input.payload === 'object' && input.payload ? input.payload : {}),
        rejection: 'amount_or_currency_mismatch',
        expectedKobo,
      }),
    });
    throw new OrderError('Payment amount or currency mismatch.', 'INVALID');
  }

  await db.transaction(async (tx) => {
    await tx.orm.public.PaymentEvent.create({
      provider: 'paystack',
      eventKey: input.eventKey,
      eventType: input.eventType,
      reference: input.reference,
      orderId: order.id,
      success: true,
      amount: input.amountKobo,
      currency: 'NGN',
      payloadJson: toJsonValue(input.payload),
    });

    await tx.orm.public.CommerceOrder.where({ id: order.id }).update({
      status: 'paid',
      paidAt: input.paidAt ?? new Date(),
      paidAmount: order.implementationAmount,
    });
  });

  const paidOrder = await getOrderById(order.id);

  // Phase 6 , best-effort; payment success must not fail if provisioning errors.
  const { tryEnqueueProvisioning } = await import('../provisioning');
  await tryEnqueueProvisioning(paidOrder.id);

  return { duplicate: false as const, order: paidOrder };
}

/** Server-side verify after redirect , still does not trust the browser alone. */
export async function reconcilePaystackReference(reference: string) {
  if (!isPaystackConfigured()) {
    throw new OrderError('PAYSTACK_SECRET_KEY is not configured.', 'PAYSTACK');
  }

  const data = await verifyPaystackTransaction(reference);
  if (data.status !== 'success') {
    return { paid: false as const, order: await getOrderByPaystackReference(reference) };
  }

  const result = await applyVerifiedPayment({
    eventKey: `verify:${data.id ?? reference}`,
    eventType: 'charge.success.verify',
    reference: data.reference ?? reference,
    amountKobo: data.amount ?? 0,
    currency: data.currency ?? 'NGN',
    payload: data,
    paidAt: data.paid_at ? new Date(data.paid_at) : new Date(),
  });

  return { paid: true as const, order: result.order };
}

export async function listOrders(limit = 100) {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  return db.orm.public.CommerceOrder.orderBy((o) => o.createdAt.desc())
    .limit(limit)
    .include('contract')
    .all();
}

export async function listCustomersFromOrders() {
  if (!isDatabaseConfigured()) {
    throw new OrderError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }
  const orders = await db.orm.public.CommerceOrder.orderBy((o) => o.createdAt.desc()).all();
  const map = new Map<
    string,
    {
      key: string;
      orgName: string;
      contactEmail: string;
      contactName: string | null;
      contactPhone: string | null;
      orderCount: number;
      paidOrderCount: number;
      lastOrderAt: Date;
      productIds: string[];
    }
  >();

  for (const order of orders) {
    const email = order.contactEmail?.trim().toLowerCase();
    const org = order.orgName?.trim();
    if (!email && !org) continue;
    const key = `${(org || 'unknown').toLowerCase()}|${email || 'unknown'}`;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, {
        key,
        orgName: org || 'Unknown organisation',
        contactEmail: email || '',
        contactName: order.contactName,
        contactPhone: order.contactPhone,
        orderCount: 1,
        paidOrderCount: order.status === 'paid' ? 1 : 0,
        lastOrderAt: order.createdAt,
        productIds: [order.productId],
      });
    } else {
      existing.orderCount += 1;
      if (order.status === 'paid') existing.paidOrderCount += 1;
      if (!existing.productIds.includes(order.productId)) {
        existing.productIds.push(order.productId);
      }
      if (order.createdAt > existing.lastOrderAt) {
        existing.lastOrderAt = order.createdAt;
        existing.contactName = order.contactName ?? existing.contactName;
        existing.contactPhone = order.contactPhone ?? existing.contactPhone;
      }
    }
  }

  return [...map.values()].sort(
    (a, b) => b.lastOrderAt.getTime() - a.lastOrderAt.getTime(),
  );
}

export function serializeOrder(order: Awaited<ReturnType<typeof getOrderById>>) {
  const product = getProductById(order.productId);
  return {
    id: order.id,
    publicId: order.publicId,
    status: order.status,
    productId: order.productId,
    productName: product?.name ?? order.productId,
    currency: order.currency,
    requiresConsultation: order.requiresConsultation,
    organisation: {
      orgName: order.orgName,
      contactName: order.contactName,
      contactEmail: order.contactEmail,
      contactPhone: order.contactPhone,
      orgAddress: order.orgAddress,
    },
    quoteInput: order.quoteInputJson,
    quote: order.quoteSnapshotJson,
    implementationAmount: order.implementationAmount,
    implementationCustom: order.implementationCustom,
    monthlyAmount: order.monthlyAmount,
    monthlyCustom: order.monthlyCustom,
    paystackReference: order.paystackReference,
    paidAt: order.paidAt,
    paidAmount: order.paidAmount,
    contract: order.contract
      ? {
          id: order.contract.id,
          version: order.contract.version,
          status: order.contract.status,
          title: order.contract.title,
          bodyMarkdown: order.contract.bodyMarkdown,
          contentHash: order.contract.contentHash,
          signerName: order.contract.signerName,
          signerEmail: order.contract.signerEmail,
          signedAt: order.contract.signedAt,
          signatureMethod: order.contract.signatureMethod,
        }
      : null,
    createdAt: order.createdAt,
  };
}
