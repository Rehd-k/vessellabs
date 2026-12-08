import { NextResponse } from 'next/server';
import {
  QuotationError,
  getQuotationByPublicId,
  serializeQuotation,
  signQuotation,
  voidQuotation,
} from '@/lib/commerce/quotations';

type Params = { params: Promise<{ publicId: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const quotation = await getQuotationByPublicId(publicId);
    return NextResponse.json({ quotation: serializeQuotation(quotation) });
  } catch (error) {
    if (error instanceof QuotationError) {
      const status =
        error.code === 'NOT_CONFIGURED' ? 503 : error.code === 'NOT_FOUND' ? 404 : 400;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }
    console.error('quotations GET', error);
    return NextResponse.json({ error: 'Failed to load quotation' }, { status: 500 });
  }
}

/** Status transitions only — commercial lines stay frozen. */
export async function PATCH(request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const body = (await request.json()) as { action?: string };
    if (body.action === 'sign') {
      const quotation = await signQuotation(publicId);
      return NextResponse.json({ quotation: serializeQuotation(quotation) });
    }
    if (body.action === 'void') {
      const quotation = await voidQuotation(publicId);
      return NextResponse.json({ quotation: serializeQuotation(quotation) });
    }
    return NextResponse.json(
      { error: 'Unsupported action. Use "sign" or "void".' },
      { status: 400 },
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
    console.error('quotations PATCH', error);
    return NextResponse.json({ error: 'Failed to update quotation' }, { status: 500 });
  }
}
