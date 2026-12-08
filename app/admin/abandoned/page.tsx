import Link from 'next/link';
import { AdminPageHeader, DataTable } from '../../component/admin/AdminTable';
import { formatDate } from '../../component/admin/format';
import {
  listAbandonedConfigurations,
  serializeAbandoned,
} from '@/lib/commerce/abandoned';
import { getProductById } from '@/lib/commerce/catalogue';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminAbandonedPage() {
  if (!isDatabaseConfigured()) {
    return (
      <AdminPageHeader title="Abandoned configurations" description="DATABASE_URL is required." />
    );
  }

  const rows = (await listAbandonedConfigurations()).map((row) => serializeAbandoned(row));

  return (
    <>
      <AdminPageHeader
        title="Abandoned configurations"
        description="Configurator drafts synced when organisation details or progress exist."
      />
      <DataTable
        columns={['Product', 'Organisation', 'Email', 'Step', 'Last seen', 'Resume']}
        empty="No abandoned drafts captured yet."
        rows={rows.map((row) => {
          const product = getProductById(row.productId);
          const resumeHref = `/configure?product=${product?.slug ?? row.productId}`;
          return [
            product?.name ?? row.productId,
            row.orgName || '—',
            row.contactEmail || '—',
            String(row.step + 1),
            formatDate(row.lastSeenAt),
            <Link
              key={`${row.id}-resume`}
              href={resumeHref}
              className="font-mono text-xs text-surface-tint hover:underline"
            >
              Open configurator →
            </Link>,
          ];
        })}
      />
    </>
  );
}
