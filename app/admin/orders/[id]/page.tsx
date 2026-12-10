import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdminPageHeader, AdminCard, StatusPill } from '../../../component/admin/AdminTable';
import { formatDate, formatNaira } from '../../../component/admin/format';
import { getOrderById, OrderError, serializeOrder } from '@/lib/commerce/orders';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ id: string }> };

export default async function AdminOrderDetailPage({ params }: Props) {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Order" description="DATABASE_URL is required." />;
  }

  const { id } = await params;
  let order;
  try {
    order = serializeOrder(await getOrderById(id));
  } catch (error) {
    if (error instanceof OrderError && error.code === 'NOT_FOUND') notFound();
    throw error;
  }

  return (
    <>
      <AdminPageHeader
        eyebrow="Orders"
        title={order.publicId}
        description={`${order.productName} · ${order.organisation.orgName || 'Unknown org'}`}
      />

      <div className="mb-6">
        <Link href="/admin/orders" className="font-mono text-xs text-surface-tint hover:underline">
          ← All orders
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <AdminCard>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
            Status
          </p>
          <div className="mt-3">
            <StatusPill status={order.status} />
          </div>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant">Created</dt>
              <dd>{formatDate(order.createdAt)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant">Paid at</dt>
              <dd>{formatDate(order.paidAt)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant">Paid amount</dt>
              <dd>{formatNaira(order.paidAmount)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-on-surface-variant">Monthly</dt>
              <dd>
                {order.monthlyCustom ? 'Custom' : formatNaira(order.monthlyAmount)}
              </dd>
            </div>
          </dl>
        </AdminCard>

        <AdminCard>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
            Organisation
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            <div>
              <dt className="text-on-surface-variant">Name</dt>
              <dd className="font-medium">{order.organisation.orgName || ','}</dd>
            </div>
            <div>
              <dt className="text-on-surface-variant">Contact</dt>
              <dd>
                {order.organisation.contactName || ','}
                <br />
                <span className="font-mono text-xs">{order.organisation.contactEmail}</span>
              </dd>
            </div>
            <div>
              <dt className="text-on-surface-variant">Phone</dt>
              <dd>{order.organisation.contactPhone || ','}</dd>
            </div>
          </dl>
        </AdminCard>
      </div>

      {order.contract ? (
        <AdminCard className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-on-surface">Contract</h2>
            <StatusPill status={order.contract.status} />
          </div>
          <p className="mt-2 text-sm text-on-surface-variant">{order.contract.title}</p>
          <p className="mt-2 font-mono text-[11px] text-on-surface-variant">
            Signer: {order.contract.signerName || ','} · {formatDate(order.contract.signedAt)}
          </p>
          <pre className="mt-4 max-h-80 overflow-auto rounded-xl bg-surface-low/70 p-4 font-mono text-xs whitespace-pre-wrap text-on-surface">
            {order.contract.bodyMarkdown}
          </pre>
        </AdminCard>
      ) : null}
    </>
  );
}
