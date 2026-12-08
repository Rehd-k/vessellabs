import { createHmac, timingSafeEqual } from 'node:crypto';

const PAYSTACK_BASE = 'https://api.paystack.co';

export class PaystackError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED' | 'API' | 'INVALID_SIGNATURE',
  ) {
    super(message);
    this.name = 'PaystackError';
  }
}

function secretKey(): string {
  const key = process.env.PAYSTACK_SECRET_KEY?.trim();
  if (!key) {
    throw new PaystackError('PAYSTACK_SECRET_KEY is not configured.', 'NOT_CONFIGURED');
  }
  return key;
}

export function isPaystackConfigured(): boolean {
  return Boolean(process.env.PAYSTACK_SECRET_KEY?.trim());
}

/** NGN amounts are stored in whole naira; Paystack expects kobo. */
export function nairaToKobo(amountNaira: number): number {
  return Math.round(amountNaira * 100);
}

export interface InitializePaymentInput {
  email: string;
  amountNaira: number;
  reference: string;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
}

export interface InitializePaymentResult {
  authorizationUrl: string;
  accessCode: string;
  reference: string;
}

export async function initializePaystackTransaction(
  input: InitializePaymentInput,
): Promise<InitializePaymentResult> {
  const response = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: input.email,
      amount: nairaToKobo(input.amountNaira),
      currency: 'NGN',
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: input.metadata,
    }),
  });

  const payload = (await response.json()) as {
    status?: boolean;
    message?: string;
    data?: { authorization_url?: string; access_code?: string; reference?: string };
  };

  if (!response.ok || !payload.status || !payload.data?.authorization_url) {
    throw new PaystackError(payload.message ?? 'Paystack initialize failed.', 'API');
  }

  return {
    authorizationUrl: payload.data.authorization_url,
    accessCode: payload.data.access_code ?? '',
    reference: payload.data.reference ?? input.reference,
  };
}

export async function verifyPaystackTransaction(reference: string) {
  const response = await fetch(
    `${PAYSTACK_BASE}/transaction/verify/${encodeURIComponent(reference)}`,
    {
      headers: { Authorization: `Bearer ${secretKey()}` },
    },
  );
  const payload = (await response.json()) as {
    status?: boolean;
    message?: string;
    data?: {
      status?: string;
      reference?: string;
      amount?: number;
      currency?: string;
      paid_at?: string;
      id?: number;
    };
  };

  if (!response.ok || !payload.status || !payload.data) {
    throw new PaystackError(payload.message ?? 'Paystack verify failed.', 'API');
  }

  return payload.data;
}

/**
 * Verify Paystack webhook authenticity.
 * Supports:
 * - Legacy `x-paystack-signature` = HMAC-SHA512(rawBody, secretKey)
 * - Newer `paystack-signature` = t=...,v1=kid:hex with PAYSTACK_WEBHOOK_SECRET
 */
export function verifyPaystackWebhookSignature(
  rawBody: string | Buffer,
  headers: Headers | Record<string, string | null | undefined>,
): boolean {
  const get = (name: string) => {
    if (headers instanceof Headers) return headers.get(name);
    return headers[name] ?? headers[name.toLowerCase()] ?? null;
  };

  const bodyBuffer = Buffer.isBuffer(rawBody) ? rawBody : Buffer.from(rawBody, 'utf8');
  const modern = get('paystack-signature');
  const legacy = get('x-paystack-signature');
  const webhookSecret = process.env.PAYSTACK_WEBHOOK_SECRET?.trim();

  if (modern && webhookSecret) {
    return verifyModernSignature(bodyBuffer, modern, webhookSecret);
  }

  if (legacy) {
    const expected = createHmac('sha512', secretKey()).update(bodyBuffer).digest('hex');
    return safeEqualHex(expected, legacy);
  }

  return false;
}

function verifyModernSignature(rawBody: Buffer, header: string, secret: string): boolean {
  const parts = header.split(',').map((p) => p.trim());
  let timestamp: number | null = null;
  const signatures: string[] = [];

  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    const key = part.slice(0, eq);
    const value = part.slice(eq + 1);
    if (key === 't') timestamp = Number(value);
    if (key === 'v1') {
      const colon = value.indexOf(':');
      signatures.push(colon >= 0 ? value.slice(colon + 1) : value);
    }
  }

  if (timestamp == null || !Number.isFinite(timestamp) || signatures.length === 0) {
    return false;
  }

  const skew = Math.abs(Math.floor(Date.now() / 1000) - timestamp);
  if (skew > 300) return false;

  const expected = createHmac('sha512', secret)
    .update(`${timestamp}.`)
    .update(rawBody)
    .digest('hex');

  return signatures.some((sig) => safeEqualHex(expected, sig));
}

function safeEqualHex(a: string, b: string): boolean {
  try {
    const left = Buffer.from(a, 'hex');
    const right = Buffer.from(b, 'hex');
    if (left.length === 0 || left.length !== right.length) return false;
    return timingSafeEqual(left, right);
  } catch {
    return false;
  }
}

export function makePaystackReference(orderPublicId: string): string {
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `VL-${orderPublicId}-${rand}`.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 100);
}
