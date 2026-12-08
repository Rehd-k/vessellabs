'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { FLEET, FLEET_FILTERS, formatFromPrice, getProductPricing } from '@/lib/commerce';

export function Fleet() {
  const [filter, setFilter] = useState<(typeof FLEET_FILTERS)[number]>('All products');

  const products = useMemo(() => {
    if (filter === 'Custom solutions') return [];
    if (filter === 'All products') return FLEET;
    return FLEET.filter((p) => p.filterTags.includes(filter));
  }, [filter]);

  return (
    <section id="products" className="band-ocean px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          Different vessels. Different destinations. One direction.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
          We don&apos;t believe in forcing every business into the same software. We build
          purpose-driven products for different industries, operations and ambitions.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-flex text-sm font-medium text-surface-tint hover:underline"
        >
          View all products →
        </Link>

        <div className="mt-10 flex flex-wrap gap-2">
          {FLEET_FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === item
                  ? 'bg-button text-on-button'
                  : 'border border-glass-border text-on-surface-variant hover:border-surface-tint hover:text-surface-tint'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {filter === 'Custom solutions' ? (
          <div className="mt-10 rounded-2xl border border-glass-border bg-surface/40 p-8">
            <h3 className="font-display text-2xl font-semibold text-on-surface">
              Custom technology &amp; software engineering
            </h3>
            <p className="mt-3 max-w-xl text-on-surface-variant">
              Need something built around your operations? Chart a discovery conversation with our
              engineering team.
            </p>
            <Link
              href="/contact"
              className="btn-primary-bloom mt-6 inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
            >
              Talk to our team
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => {
              const pricing = getProductPricing(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col rounded-2xl border border-glass-border bg-surface/35 p-6 transition-transform hover:-translate-y-1 hover:border-surface-tint/50"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-tint">
                    {product.industryLabel}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-on-surface">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-on-surface-variant">{product.description}</p>
                  {pricing && (
                    <p className="mt-4 font-mono text-sm text-[#D7B77A]">
                      {formatFromPrice(pricing)}
                    </p>
                  )}
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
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
        )}
      </div>
    </section>
  );
}
