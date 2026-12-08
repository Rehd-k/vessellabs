import type { Metadata } from 'next';
import Link from 'next/link';
import { SecondaryPageShell } from '../component/SecondaryPageShell';
import { FLEET, formatFromPrice, getProductPricing } from '@/lib/commerce';

export const metadata: Metadata = {
  title: 'Products — Vessel',
  description:
    'Explore the Vessel fleet: Helty, Helty Diagnostics, Helty Pharmacy, Avira Suite, Shelf Sense, and more.',
};

export default function ProductsIndexPage() {
  return (
    <SecondaryPageShell rhythm="alternate">
      <section className="px-5 pb-8 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
            Our fleet
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-on-surface md:text-5xl">
            Different vessels. Different destinations. One direction.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
            Purpose-driven products for healthcare, retail, hospitality, enterprise operations, and
            custom engineering.
          </p>
        </div>
      </section>

      <section className="px-5 pb-20 md:px-12 xl:px-20">
        <div className="mx-auto grid max-w-container-max gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {FLEET.map((product) => {
            const pricing = getProductPricing(product.id);
            return (
              <article
                key={product.id}
                className="flex flex-col rounded-2xl border border-glass-border bg-surface/40 p-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-tint">
                  {product.industryLabel}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-on-surface">
                  <Link href={`/products/${product.slug}`} className="hover:text-surface-tint">
                    {product.name}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-on-surface-variant">{product.description}</p>
                {pricing && (
                  <p className="mt-4 font-mono text-sm text-horizon">{formatFromPrice(pricing)}</p>
                )}
                <div className="mt-auto flex flex-wrap gap-4 pt-6">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm font-medium text-surface-tint hover:underline"
                  >
                    Explore product
                  </Link>
                  <Link
                    href={`/configure?product=${product.slug}`}
                    className="text-sm font-medium text-on-surface hover:text-surface-tint"
                  >
                    Get started
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-12 max-w-container-max rounded-2xl border border-glass-border bg-surface/30 p-8">
          <h2 className="font-display text-2xl font-semibold text-on-surface">
            Need something custom?
          </h2>
          <p className="mt-3 max-w-xl text-on-surface-variant">
            If your destination is not on the map yet, we engineer bespoke systems around how your
            organisation actually operates.
          </p>
          <Link
            href="/contact"
            className="btn-primary-bloom mt-6 inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
          >
            Start a discovery conversation
          </Link>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
