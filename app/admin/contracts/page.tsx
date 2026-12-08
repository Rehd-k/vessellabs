import Link from 'next/link';
import { AdminPageHeader, DataTable, StatusPill } from '../../component/admin/AdminTable';
import { formatDate } from '../../component/admin/format';
import { getProductById } from '@/lib/commerce/catalogue';
import { listContracts, serializeContract } from '@/lib/commerce/contracts';
import { getOrderById } from '@/lib/commerce/orders';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminContractsPage() {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Contracts" description="DATABASE_URL is required." />;
  }

  const contracts = await listContracts();
  const rows = await Promise.all(
    contracts.map(async (contract) => {
      const base = serializeContract(contract);
      let orgName = '—';
      let orderPublicId: string | null = null;
      let productName = '—';
      try {
        const order = await getOrderById(contract.orderId);
        orgName = order.orgName || '—';
        orderPublicId = order.publicId;
        productName = getProductById(order.productId)?.name ?? order.productId;
      } catch {
        // ignore
      }
      return { ...base, orgName, orderPublicId, productName };
    }),
  );

  return (
    <>
      <AdminPageHeader
        title="Contracts"
        description="Licence agreements generated at checkout and signed via Vessel clickwrap."
      />
      <DataTable
        columns={['Title', 'Organisation', 'Product', 'Status', 'Signed', 'Order']}
        empty="No contracts yet."
        rows={rows.map((contract) => [
          <div key={`${contract.id}-title`}>
            <p className="font-medium">{contract.title}</p>
            <p className="font-mono text-[11px] text-on-surface-variant">v{contract.version}</p>
          </div>,
          contract.orgName,
          contract.productName,
          <StatusPill key={`${contract.id}-status`} status={contract.status} />,
          formatDate(contract.signedAt),
          contract.orderPublicId ? (
            <Link
              key={`${contract.id}-order`}
              href={`/admin/orders/${contract.orderId}`}
              className="font-mono text-xs text-surface-tint hover:underline"
            >
              {contract.orderPublicId}
            </Link>
          ) : (
            '—'
          ),
        ])}
      />
    </>
  );
}
