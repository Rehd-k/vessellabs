import { NextResponse } from 'next/server';
import { OrderError, startPaystackCheckout } from '@/lib/commerce/orders';

type Params = { params: Promise<{ publicId: string }> };

export async function POST(_request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const payment = await startPaystackCheckout(publicId);
    return NextResponse.json({ payment });
  } catch (error) {
    if (error instanceof OrderError) {
      const status =
        error.code === 'NOT_CONFIGURED' || error.code === 'PAYSTACK'
          ? 503
          : error.code === 'NOT_FOUND'
            ? 404
            : error.code === 'IMMUTABLE'
              ? 409
              : 400;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }
    console.error('checkout pay POST', error);
    return NextResponse.json({ error: 'Failed to start payment' }, { status: 500 });
  }
}
