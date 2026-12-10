import { NextResponse } from 'next/server';
import {
  getOrderByPublicId,
  OrderError,
  reconcilePaystackReference,
  serializeOrder,
} from '@/lib/commerce/orders';

type Params = { params: Promise<{ publicId: string }> };

/** Server-side Paystack verify after redirect , does not trust the browser alone. */
export async function POST(_request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const order = await getOrderByPublicId(publicId);
    if (order.status === 'paid') {
      return NextResponse.json({ paid: true, order: serializeOrder(order) });
    }
    if (!order.paystackReference) {
      return NextResponse.json({
        paid: false,
        order: serializeOrder(order),
        message: 'No payment reference yet',
      });
    }

    const result = await reconcilePaystackReference(order.paystackReference);
    const refreshed = result.order
      ? await getOrderByPublicId(result.order.publicId)
      : order;

    return NextResponse.json({
      paid: result.paid && refreshed.status === 'paid',
      order: serializeOrder(refreshed),
    });
  } catch (error) {
    if (error instanceof OrderError) {
      const status =
        error.code === 'NOT_CONFIGURED' || error.code === 'PAYSTACK'
          ? 503
          : error.code === 'NOT_FOUND'
            ? 404
            : 400;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }
    console.error('checkout reconcile POST', error);
    return NextResponse.json({ error: 'Failed to reconcile payment' }, { status: 500 });
  }
}
