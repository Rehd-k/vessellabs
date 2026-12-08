import { db, isDatabaseConfigured } from '@/prisma/db';
import { getProductById } from './catalogue';

export class AnalyticsError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_CONFIGURED',
  ) {
    super(message);
    this.name = 'AnalyticsError';
  }
}

export async function getRevenueSnapshot() {
  if (!isDatabaseConfigured()) {
    throw new AnalyticsError('DATABASE_URL is not configured.', 'NOT_CONFIGURED');
  }

  const paidOrders = await db.orm.public.CommerceOrder.where({
    status: 'paid',
  }).all();

  const allOrders = await db.orm.public.CommerceOrder.all();

  let mrrTotal = 0;
  let implementationCollected = 0;
  const byProductMap = new Map<
    string,
    {
      productId: string;
      mrr: number;
      implementationCollected: number;
      paidOrderCount: number;
    }
  >();

  for (const order of paidOrders) {
    const monthly =
      !order.monthlyCustom && typeof order.monthlyAmount === 'number'
        ? order.monthlyAmount
        : 0;
    const paid =
      typeof order.paidAmount === 'number'
        ? order.paidAmount
        : typeof order.implementationAmount === 'number'
          ? order.implementationAmount
          : 0;

    mrrTotal += monthly;
    implementationCollected += paid;

    const bucket = byProductMap.get(order.productId) ?? {
      productId: order.productId,
      mrr: 0,
      implementationCollected: 0,
      paidOrderCount: 0,
    };
    bucket.mrr += monthly;
    bucket.implementationCollected += paid;
    bucket.paidOrderCount += 1;
    byProductMap.set(order.productId, bucket);
  }

  const pipeline: Record<string, number> = {};
  for (const order of allOrders) {
    pipeline[order.status] = (pipeline[order.status] ?? 0) + 1;
  }

  const byProduct = [...byProductMap.values()]
    .map((row) => ({
      ...row,
      productName: getProductById(row.productId)?.name ?? row.productId,
    }))
    .sort((a, b) => b.mrr - a.mrr || b.implementationCollected - a.implementationCollected);

  return {
    currency: 'NGN' as const,
    mrrTotal,
    implementationCollected,
    paidOrderCount: paidOrders.length,
    pipeline,
    byProduct,
    asOf: new Date().toISOString(),
  };
}
