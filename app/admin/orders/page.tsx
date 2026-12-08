import Link from 'next/link';
import { AdminPageHeader, StatusPill } from '../../component/admin/AdminTable';
import { SearchableTable } from '../../component/admin/SearchableTable';
import { formatDate, formatNaira } from '../../component/admin/format';
import { listOrders, serializeOrder } from '@/lib/commerce/orders';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Orders" description="DATABASE_URL is required." />;
  }

  const orders = (await listOrders()).map((order) => serializeOrder(order));

  return (
    <>
      <AdminPageHeader
        title="Orders"
        description="Checkout pipeline from draft through webhook-verified payment."
      />
      <SearchableTable
        columns={['Order', 'Organisation', 'Product', 'Status', 'Monthly', 'Impl.', 'Created']}
        empty="No orders yet."
        rows={orders.map((order) => ({
          cells: [
            <Link
              key={order.id}
              href={`/admin/orders/${order.id}`}
              className="font-mono text-xs text-surface-tint hover:underline"
            >
              {order.publicId}
            </Link>,
            order.organisation.orgName || '—',
            order.productName,
            <StatusPill key={`${order.id}-status`} status={order.status} />,
            order.monthlyCustom ? 'Custom' : formatNaira(order.monthlyAmount),
            order.implementationCustom ? 'Custom' : formatNaira(order.implementationAmount),
            formatDate(order.createdAt),
          ],
          searchText: [
            order.publicId,
            order.organisation.orgName,
            order.productName,
            order.status,
            formatDate(order.createdAt),
          ]
            .filter(Boolean)
            .join(' '),
        }))}
      />
    </>
  );
}
