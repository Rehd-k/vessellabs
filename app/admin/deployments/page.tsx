import Link from 'next/link';
import { AdminPageHeader, DataTable, StatusPill } from '../../component/admin/AdminTable';
import { DeploymentStatusEditor } from '../../component/admin/DeploymentStatusEditor';
import { formatDate } from '../../component/admin/format';
import { listDeployments, serializeDeployment } from '@/lib/commerce/provisioning';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminDeploymentsPage() {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Deployments" description="DATABASE_URL is required." />;
  }

  const deployments = (await listDeployments()).map((job) => serializeDeployment(job));

  return (
    <>
      <AdminPageHeader
        title="Deployments"
        description="Human implementation tracker created after verified payment."
      />
      <DataTable
        columns={['Organisation', 'Product', 'Contact', 'Status', 'Updated', 'Advance']}
        empty="No deployments yet. Paid orders enqueue jobs automatically."
        rows={deployments.map((job) => [
          <div key={`${job.id}-org`}>
            <p className="font-medium">{job.orgName}</p>
            <Link
              href={`/admin/orders/${job.orderId}`}
              className="font-mono text-[11px] text-surface-tint hover:underline"
            >
              View order →
            </Link>
          </div>,
          job.productName,
          <div key={`${job.id}-contact`}>
            <p>{job.contactName || '—'}</p>
            <p className="font-mono text-[11px] text-on-surface-variant">{job.contactEmail}</p>
          </div>,
          <StatusPill key={`${job.id}-status`} status={job.status} />,
          formatDate(job.statusUpdatedAt),
          <DeploymentStatusEditor
            key={`${job.id}-editor`}
            id={job.id}
            status={job.status}
            notes={job.notes}
          />,
        ])}
      />
    </>
  );
}
