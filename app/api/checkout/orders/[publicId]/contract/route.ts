import { NextResponse } from 'next/server';
import {
  ContractError,
  generateContractForOrder,
  serializeContract,
} from '@/lib/commerce/contracts';
import { getOrderByPublicId, OrderError } from '@/lib/commerce/orders';

type Params = { params: Promise<{ publicId: string }> };

export async function POST(_request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const order = await getOrderByPublicId(publicId);
    const contract = await generateContractForOrder(order.id);
    return NextResponse.json({ contract: serializeContract(contract) });
  } catch (error) {
    if (error instanceof OrderError || error instanceof ContractError) {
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
    console.error('checkout contract POST', error);
    return NextResponse.json({ error: 'Failed to generate contract' }, { status: 500 });
  }
}
