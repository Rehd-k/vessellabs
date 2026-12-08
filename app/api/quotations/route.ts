import { NextResponse } from 'next/server';
import {
  QuotationError,
  createQuotation,
  serializeQuotation,
} from '@/lib/commerce/quotations';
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

/** Create an immutable quotation snapshot from the current catalogue. */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      input?: unknown;
      orgName?: string;
      contactEmail?: string;
      status?: 'draft' | 'proposed';
    };

    if (!isQuoteInput(body.input)) {
      return NextResponse.json(
        {
          error:
            'Invalid quote input. Required: productId, tierId, supportPlanId, branchCount, moduleIds[]',
        },
        { status: 400 },
      );
    }

    const quotation = await createQuotation({
      input: body.input,
      orgName: body.orgName,
      contactEmail: body.contactEmail,
      status: body.status === 'proposed' ? 'proposed' : 'draft',
    });

    return NextResponse.json(
      { quotation: serializeQuotation(quotation) },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof QuotationError) {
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
    console.error('quotations POST', error);
    return NextResponse.json({ error: 'Failed to create quotation' }, { status: 500 });
  }
}
