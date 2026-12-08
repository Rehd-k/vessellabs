import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { SecondaryPageShell } from '../../component/SecondaryPageShell';
import {
  getIndustryById,
  getProductById,
  listIndustryIds,
} from '@/lib/commerce';

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return listIndustryIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const destination = getIndustryById(id);
  if (!destination) return { title: 'Industry — Vessel' };
  return {
    title: `${destination.name} — Vessel`,
    description: destination.description,
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { id } = await params;
  const destination = getIndustryById(id);
  if (!destination) notFound();

  // Direct destinations without a chooser jump to the product page
  if (!destination.chooser) {
    if (destination.productId && destination.productId !== 'custom') {
      const product = getProductById(destination.productId);
      if (product) redirect(`/products/${product.slug}`);
    }
    redirect('/contact');
  }

  return (
    <SecondaryPageShell rhythm="ice">
      <section className="px-5 pb-20 pt-8 md:px-12 xl:px-20">
        <div className="mx-auto max-w-container-max">
          <nav className="mb-8 font-mono text-xs text-on-surface-variant">
            <Link href="/industries" className="hover:text-surface-tint">
              Industries
            </Link>
            <span className="mx-2">/</span>
            <span className="text-on-surface">{destination.name}</span>
          </nav>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
            Find your bearings
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
            {destination.chooser.question}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-on-surface-variant">
            {destination.description}
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {destination.chooser.options.map((option) => {
              const product = getProductById(option.productId);
              const href =
                option.productId === 'custom'
                  ? '/contact'
                  : product
                    ? `/products/${product.slug}`
                    : '/contact';

              return (
                <Link
                  key={option.id}
                  href={href}
                  className="rounded-2xl border border-glass-border bg-surface/70 p-6 transition-colors hover:border-surface-tint"
                >
                  <h2 className="font-display text-xl font-semibold text-on-surface">
                    {option.label}
                  </h2>
                  <p className="mt-2 text-sm text-on-surface-variant">{option.description}</p>
                  <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-surface-tint">
                    {option.productId === 'custom'
                      ? 'Talk to engineering'
                      : product
                        ? `Continues with ${product.name}`
                        : 'Continue'}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href="/industries"
              className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface hover:border-surface-tint"
            >
              ← All destinations
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center text-sm font-medium text-surface-tint hover:underline"
            >
              Prefer a conversation?
            </Link>
          </div>
        </div>
      </section>
    </SecondaryPageShell>
  );
}
