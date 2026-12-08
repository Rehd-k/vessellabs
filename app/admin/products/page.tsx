import Link from 'next/link';
import { AdminPageHeader, DataTable, StatusPill } from '../../component/admin/AdminTable';
import { ProductAvailabilityToggle } from '../../component/admin/ProductAvailabilityToggle';
import { listCatalogueProducts } from '@/lib/commerce/pricing/repository';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  if (!isDatabaseConfigured()) {
    return (
      <AdminPageHeader title="Products" description="DATABASE_URL is required." />
    );
  }

  const products = await listCatalogueProducts();

  return (
    <>
      <AdminPageHeader
        title="Products"
        description="Fleet catalogue availability and deep links into pricing."
      />
      <DataTable
        columns={['Name', 'Family', 'Industry', 'Available', 'Pricing']}
        empty="No products seeded yet."
        rows={products.map((product) => [
          <div key={`${product.id}-name`}>
            <p className="font-medium text-on-surface">{product.name}</p>
            <p className="font-mono text-[11px] text-on-surface-variant">{product.slug}</p>
          </div>,
          product.family,
          product.industryLabel,
          <ProductAvailabilityToggle
            key={`${product.id}-avail`}
            productId={product.id}
            available={product.available}
          />,
          <Link
            key={`${product.id}-pricing`}
            href={`/admin/pricing?product=${product.id}`}
            className="font-mono text-xs text-surface-tint hover:underline"
          >
            View pricing →
          </Link>,
        ])}
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {products.map((product) => (
          <StatusPill
            key={`${product.id}-chip`}
            status={product.available ? 'live' : 'void'}
          />
        ))}
      </div>
    </>
  );
}
