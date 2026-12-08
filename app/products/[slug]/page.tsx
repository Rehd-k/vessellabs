import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SecondaryPageShell } from '../../component/SecondaryPageShell';
import { ProductCTAs } from '../../component/products/ProductCTAs';
import { ProductMediaGallery } from '../../component/products/ProductMediaGallery';
import {
  FLEET,
  formatFromPrice,
  formatNaira,
  getProductPricing,
  getProductWithPage,
  getRelatedProducts,
  listProductSlugs,
} from '@/lib/commerce';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return listProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getProductWithPage(slug);
  if (!data) return { title: 'Product — Vessel' };
  return {
    title: `${data.product.name} — Vessel`,
    description: data.product.description,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getProductWithPage(slug);
  if (!data) notFound();

  const { product, page } = data;
  const pricing = getProductPricing(product.id);
  const related = getRelatedProducts(slug);
  const family =
    product.family === 'helty'
      ? FLEET.filter((p) => p.family === 'helty' && p.slug !== slug)
      : [];

  return (
    <SecondaryPageShell rhythm="alternate">
      <section className="px-5 pb-12 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <nav className="mb-8 font-mono text-xs text-on-surface-variant">
            <Link href="/products" className="hover:text-surface-tint">
              Products
            </Link>
            <span className="mx-2">/</span>
            <span className="text-on-surface">{product.name}</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
            {product.industryLabel}
            {product.family === 'helty' ? ' · Helty family' : ''}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-on-surface md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-on-surface-variant">{page.headline}</p>
          <ProductCTAs slug={product.slug} className="mt-8" />
          {pricing && (
            <p className="mt-6 font-mono text-sm text-horizon">
              {formatFromPrice(pricing)}
              {pricing.fromImplementation &&
                typeof pricing.fromImplementation !== 'string' &&
                ` · implementation from ${formatNaira(pricing.fromImplementation.amount)}`}
              {pricing.disclaimer ? ` · ${pricing.disclaimer}` : ''}
            </p>
          )}
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-container-max gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-on-surface">The challenge</h2>
            <p className="mt-3 text-on-surface-variant">{page.challenge}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              What Vessel engineered
            </h2>
            <p className="mt-3 text-on-surface-variant">{page.engineered}</p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <h2 className="font-display text-2xl font-semibold text-on-surface md:text-3xl">
            Capabilities
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {page.capabilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-glass-border bg-surface/40 p-6"
              >
                <h3 className="font-display text-lg font-semibold text-on-surface">{item.title}</h3>
                <p className="mt-2 text-sm text-on-surface-variant">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <h2 className="font-display text-2xl font-semibold text-on-surface md:text-3xl">
            Operational outcomes
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {page.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="rounded-xl border border-glass-border bg-surface/30 px-5 py-4 text-on-surface"
              >
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <h2 className="mb-8 font-display text-2xl font-semibold text-on-surface md:text-3xl">
            Inside the product
          </h2>
          <ProductMediaGallery media={page.media} />
        </div>
      </section>

      {pricing && (
        <section className="px-5 py-16 md:px-12 xl:px-20">
          <div className="mx-auto max-w-container-max rounded-3xl border border-glass-border bg-surface/40 p-8 md:p-10">
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              Chart your course
            </h2>
            <p className="mt-3 max-w-2xl text-on-surface-variant">
              Configure scale, package, and modules with live seed pricing. Enterprise and custom
              scopes go to consultation — we never invent a fake number.
            </p>
            {pricing.tiers.length > 0 && (
              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {pricing.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className="rounded-2xl border border-glass-border bg-background/40 p-5"
                  >
                    <p className="font-display font-semibold text-on-surface">{tier.name}</p>
                    <p className="mt-2 font-mono text-sm text-surface-tint">
                      {tier.monthly === 'custom'
                        ? 'Custom'
                        : `${formatNaira(tier.monthly.amount)}/mo`}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <ProductCTAs slug={product.slug} className="mt-8" />
          </div>
        </section>
      )}

      {(family.length > 0 || related.length > 0) && (
        <section className="px-5 py-16 md:px-12 xl:px-20">
          <div className="mx-auto max-w-container-max">
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              {family.length > 0 ? 'More from the Helty family' : 'Related vessels'}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(family.length > 0 ? family : related).map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="rounded-2xl border border-glass-border bg-surface/40 p-6 transition-colors hover:border-surface-tint"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-surface-tint">
                    {item.industryLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-on-surface">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{item.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SecondaryPageShell>
  );
}
