import Link from 'next/link';
import {
  AdminPageHeader,
  DataTable,
  KpiTile,
  StatusPill,
} from '../component/admin/AdminTable';
import { formatDate, formatNaira } from '../component/admin/format';
import { getRevenueSnapshot } from '@/lib/commerce/analytics';
import { listOrders, serializeOrder } from '@/lib/commerce/orders';
import {
  countOpenEnquiries,
  listEnquiries,
  serializeEnquiry,
} from '@/lib/commerce/enquiries';
import { listDeployments, serializeDeployment } from '@/lib/commerce/provisioning';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  if (!isDatabaseConfigured()) {
    return (
      <>
        <AdminPageHeader
          title="Dashboard"
          description="Connect DATABASE_URL to load commercial operations data."
        />
        <p className="rounded-2xl border border-glass-border bg-surface/80 p-5 text-sm text-on-surface-variant">
          Database is not configured. Set <code className="font-mono">DATABASE_URL</code> and run{' '}
          <code className="font-mono">npm run db:update</code>.
        </p>
      </>
    );
  }

  const [revenue, orders, enquiries, deployments, openEnquiryCount] = await Promise.all([
    getRevenueSnapshot(),
    listOrders(8),
    listEnquiries(6),
    listDeployments(6),
    countOpenEnquiries(),
  ]);

  const recentOrders = orders.map((order) => serializeOrder(order));
  const recentEnquiries = enquiries.map((row) => serializeEnquiry(row));
  const recentDeployments = deployments.map((job) => serializeDeployment(job));

  return (
    <>
      <AdminPageHeader
        title="Commercial overview"
        description="MRR from paid subscriptions, implementation cash collected, and live pipeline."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiTile label="MRR" value={formatNaira(revenue.mrrTotal)} hint="Paid monthly totals" />
        <KpiTile
          label="Implementation collected"
          value={formatNaira(revenue.implementationCollected)}
          hint="Verified Paystack receipts"
        />
        <KpiTile
          label="Paid orders"
          value={String(revenue.paidOrderCount)}
          hint="Webhook-verified only"
        />
        <KpiTile
          label="Open enquiries"
          value={String(openEnquiryCount)}
          hint="New and under review"
        />
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-on-surface">Revenue by product</h2>
          <Link href="/admin/orders" className="font-mono text-xs text-surface-tint hover:underline">
            All orders →
          </Link>
        </div>
        <DataTable
          columns={['Product', 'MRR', 'Implementation', 'Paid orders']}
          empty="No paid orders yet."
          rows={revenue.byProduct.map((row) => [
            row.productName,
            formatNaira(row.mrr),
            formatNaira(row.implementationCollected),
            String(row.paidOrderCount),
          ])}
        />
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-display text-xl font-semibold text-on-surface">Recent orders</h2>
          <DataTable
            columns={['Order', 'Org', 'Status', 'Created']}
            empty="No orders yet."
            rows={recentOrders.map((order) => [
              <Link
                key={order.id}
                href={`/admin/orders/${order.id}`}
                className="font-mono text-xs text-surface-tint hover:underline"
              >
                {order.publicId}
              </Link>,
              order.organisation.orgName || ',',
              <StatusPill key={`${order.id}-status`} status={order.status} />,
              formatDate(order.createdAt),
            ])}
          />
        </div>
        <div>
          <h2 className="mb-4 font-display text-xl font-semibold text-on-surface">Deployments</h2>
          <DataTable
            columns={['Org', 'Product', 'Status']}
            empty="No deployment jobs yet."
            rows={recentDeployments.map((job) => [
              <Link
                key={job.id}
                href="/admin/deployments"
                className="text-surface-tint hover:underline"
              >
                {job.orgName}
              </Link>,
              job.productName,
              <StatusPill key={`${job.id}-status`} status={job.status} />,
            ])}
          />
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-on-surface">Latest enquiries</h2>
          <Link
            href="/admin/enquiries"
            className="font-mono text-xs text-surface-tint hover:underline"
          >
            Inbox →
          </Link>
        </div>
        <DataTable
          columns={['Source', 'Name', 'Subject', 'Status', 'When']}
          empty="No enquiries captured yet."
          rows={recentEnquiries.map((enquiry) => [
            enquiry.source,
            enquiry.name,
            enquiry.subject || enquiry.company || ',',
            <StatusPill key={`${enquiry.id}-status`} status={enquiry.status} />,
            formatDate(enquiry.createdAt),
          ])}
        />
      </section>
    </>
  );
}
