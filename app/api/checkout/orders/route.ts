import { NextResponse } from 'next/server';
import { createOrder, OrderError, serializeOrder } from '@/lib/commerce/orders';
import type { QuoteInput } from '@/lib/commerce/pricing/types';

function isQuoteInput(value: unknown): value is QuoteInput {
  if (!value || typeof value !== 'object') return false;
  const input = value as Record<string, unknown>;
  return (
    typeof input.productId === 'string' &&
    typeof input.tierId === 'string' &&
    typeof input.supportPlanId === 'string' &&
    typeof input.branchCount === 'number' &&
    Array.isArray(input.moduleIds)
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      input?: unknown;
      organisation?: {
        orgName?: string;
        contactName?: string;
        contactEmail?: string;
        contactPhone?: string;
        orgAddress?: string;
      };
    };

    if (!isQuoteInput(body.input) || !body.organisation) {
      return NextResponse.json(
        { error: 'input and organisation are required' },
        { status: 400 },
      );
    }

    const order = await createOrder({
      input: body.input,
      organisation: {
        orgName: body.organisation.orgName ?? '',
        contactName: body.organisation.contactName ?? '',
        contactEmail: body.organisation.contactEmail ?? '',
        contactPhone: body.organisation.contactPhone,
        orgAddress: body.organisation.orgAddress,
      },
    });

    return NextResponse.json({ order: serializeOrder(order) }, { status: 201 });
  } catch (error) {
    if (error instanceof OrderError) {
      const status =
        error.code === 'NOT_CONFIGURED'
          ? 503
          : error.code === 'NOT_FOUND'
            ? 404
            : error.code === 'IMMUTABLE'
              ? 409
              : 400;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }
    console.error('checkout/orders POST', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
