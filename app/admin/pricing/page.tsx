import { AdminPageHeader, DataTable, StatusPill } from '../../component/admin/AdminTable';
import { PricingAmountEditor } from '../../component/admin/PricingAmountEditor';
import { PricingStatusEditor } from '../../component/admin/PricingStatusEditor';
import { formatNaira } from '../../component/admin/format';
import { getProductById } from '@/lib/commerce/catalogue';
import {
  getCataloguePricing,
  listCataloguePricing,
} from '@/lib/commerce/pricing/repository';
import { isDatabaseConfigured } from '@/prisma/db';

export const dynamic = 'force-dynamic';

type Props = { searchParams: Promise<{ product?: string }> };

export default async function AdminPricingPage({ searchParams }: Props) {
  if (!isDatabaseConfigured()) {
    return <AdminPageHeader title="Pricing" description="DATABASE_URL is required." />;
  }

  const { product: selectedId } = await searchParams;
  const items = await listCataloguePricing();
  const detail = selectedId ? await getCataloguePricing(selectedId) : null;
  const selectedProduct = selectedId ? getProductById(selectedId) : null;

  return (
    <>
      <AdminPageHeader
        title="Pricing"
        description="Catalogue versions freeze into quotations , edits bump version, never rewrite signed quotes."
      />

      <DataTable
        columns={['Product', 'Status', 'From monthly', 'From impl.', 'Version', '']}
        empty="No pricing rows."
        rows={items.map((item) => {
          const product = getProductById(item.productId);
          return [
            product?.name ?? item.productId,
            <StatusPill key={`${item.productId}-status`} status={item.status} />,
            formatNaira(item.fromMonthly.amount),
            item.fromImplementation
              ? formatNaira(item.fromImplementation.amount)
              : ',',
            `v${item.catalogueVersion}`,
            <a
              key={`${item.productId}-link`}
              href={`/admin/pricing?product=${item.productId}`}
              className="font-mono text-xs text-surface-tint hover:underline"
            >
              Manage →
            </a>,
          ];
        })}
      />

      {detail && selectedProduct ? (
        <section className="mt-10 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="space-y-6">
            <PricingStatusEditor
              productId={detail.productId}
              status={detail.status}
              disclaimer={detail.disclaimer ?? null}
              catalogueVersion={detail.catalogueVersion}
            />
            <PricingAmountEditor
              productId={detail.productId}
              rows={[
                ...detail.tiers.map((tier) => ({
                  id: tier.id,
                  name: tier.name,
                  kind: 'tier' as const,
                  monthly: tier.monthly === 'custom' ? ('custom' as const) : tier.monthly.amount,
                })),
                ...detail.modules.map((module) => ({
                  id: module.id,
                  name: module.name,
                  kind: 'module' as const,
                  monthly:
                    module.monthly === 'custom' ? ('custom' as const) : module.monthly.amount,
                })),
              ]}
            />
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-glass-border bg-surface/80 p-5">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                {selectedProduct.name} tiers
              </h2>
              <ul className="mt-4 space-y-2">
                {detail.tiers.map((tier) => (
                  <li
                    key={tier.id}
                    className="flex items-center justify-between gap-3 border-b border-glass-border/60 py-2 text-sm last:border-0"
                  >
                    <span>
                      {tier.name}
                      {tier.enterpriseOnly ? (
                        <span className="ml-2 font-mono text-[10px] uppercase text-horizon">
                          enterprise
                        </span>
                      ) : null}
                    </span>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {tier.monthly === 'custom'
                        ? 'Custom'
                        : formatNaira(tier.monthly.amount)}
                      /mo
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-glass-border bg-surface/80 p-5">
              <h2 className="font-display text-lg font-semibold text-on-surface">Modules</h2>
              <ul className="mt-4 space-y-2">
                {detail.modules.map((module) => (
                  <li
                    key={module.id}
                    className="flex items-center justify-between gap-3 border-b border-glass-border/60 py-2 text-sm last:border-0"
                  >
                    <span>{module.name}</span>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {module.monthly === 'custom'
                        ? 'Custom'
                        : formatNaira(module.monthly.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
