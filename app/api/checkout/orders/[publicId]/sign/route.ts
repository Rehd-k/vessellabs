import { NextResponse } from 'next/server';
import {
  ContractError,
  serializeContract,
  signContractClickwrap,
} from '@/lib/commerce/contracts';
import {
  getOrderByPublicId,
  OrderError,
  serializeOrder,
} from '@/lib/commerce/orders';

type Params = { params: Promise<{ publicId: string }> };

export async function POST(request: Request, { params }: Params) {
  const { publicId } = await params;
  try {
    const body = (await request.json()) as {
      signerName?: string;
      signerEmail?: string;
      accepted?: boolean;
    };

    const order = await getOrderByPublicId(publicId);
    const contract = await signContractClickwrap({
      orderId: order.id,
      signerName: body.signerName ?? order.contactName ?? '',
      signerEmail: body.signerEmail ?? order.contactEmail ?? '',
      accepted: Boolean(body.accepted),
      ipAddress: request.headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
      userAgent: request.headers.get('user-agent') ?? undefined,
    });

    const refreshed = await getOrderByPublicId(publicId);
    return NextResponse.json({
      contract: serializeContract(contract),
      order: serializeOrder(refreshed),
    });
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
    console.error('checkout sign POST', error);
    return NextResponse.json({ error: 'Failed to sign contract' }, { status: 500 });
  }
}
