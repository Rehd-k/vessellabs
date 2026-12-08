import { NextResponse } from 'next/server';
import { AdminAuthError, requireAdminSession } from '@/lib/admin/auth';
import {
  listContracts,
  ContractError,
  serializeContract,
} from '@/lib/commerce/contracts';
import { getOrderById } from '@/lib/commerce/orders';
import { getProductById } from '@/lib/commerce/catalogue';
import { isDatabaseConfigured } from '@/prisma/db';

export async function GET() {
  try {
    await requireAdminSession();
  } catch (error) {
    if (error instanceof AdminAuthError) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    throw error;
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'DATABASE_URL is not configured' }, { status: 503 });
  }

  try {
    const contracts = await listContracts();
    const items = await Promise.all(
      contracts.map(async (contract) => {
        let orgName: string | null = null;
        let orderPublicId: string | null = null;
        let productId: string | null = null;
        try {
          const order = await getOrderById(contract.orderId);
          orgName = order.orgName;
          orderPublicId = order.publicId;
          productId = order.productId;
        } catch {
          // Order may be missing in edge cases.
        }
        return {
          ...serializeContract(contract),
          orgName,
          orderPublicId,
          productId,
          productName: productId ? (getProductById(productId)?.name ?? productId) : null,
        };
      }),
    );
    return NextResponse.json({ contracts: items });
  } catch (error) {
    if (error instanceof ContractError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    console.error('admin/contracts', error);
    return NextResponse.json({ error: 'Failed to load contracts' }, { status: 500 });
  }
}
