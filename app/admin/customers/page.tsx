import { AdminPageHeader, DataTable } from '../../component/admin/AdminTable';
import { formatDate } from '../../component/admin/format';
import { getProductById } from '@/lib/commerce/catalogue';
import { listCustomersFromOrders } from '@/lib/commerce/orders';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminCustomersPage() {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Customers" description="DATABASE_URL is required." />;
  }

  const customers = await listCustomersFromOrders();

  return (
    <>
      <AdminPageHeader
        title="Customers"
        description="Derived from commerce orders until dedicated organisation CRM lands."
      />
      <DataTable
        columns={['Organisation', 'Contact', 'Orders', 'Paid', 'Products', 'Last order']}
        empty="No customers yet."
        rows={customers.map((customer) => [
          <div key={`${customer.key}-org`}>
            <p className="font-medium">{customer.orgName}</p>
            {customer.contactPhone ? (
              <p className="font-mono text-[11px] text-on-surface-variant">
                {customer.contactPhone}
              </p>
            ) : null}
          </div>,
          <div key={`${customer.key}-contact`}>
            <p>{customer.contactName || ','}</p>
            <p className="font-mono text-[11px] text-on-surface-variant">
              {customer.contactEmail || ','}
            </p>
          </div>,
          String(customer.orderCount),
          String(customer.paidOrderCount),
          customer.productIds
            .map((id) => getProductById(id)?.name ?? id)
            .join(', '),
          formatDate(customer.lastOrderAt),
        ])}
      />
    </>
  );
}
