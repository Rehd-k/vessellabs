import { NextResponse } from 'next/server';
import { getOrderByPublicId, OrderError, serializeOrder } from '@/lib/commerce/orders';

type Params = { params: Promise<{ publicId: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const order = await getOrderByPublicId(publicId);
    return NextResponse.json({ order: serializeOrder(order) });
  } catch (error) {
    if (error instanceof OrderError) {
      const status =
        error.code === 'NOT_CONFIGURED' ? 503 : error.code === 'NOT_FOUND' ? 404 : 400;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }
    console.error('checkout/orders GET', error);
    return NextResponse.json({ error: 'Failed to load order' }, { status: 500 });
  }
}
