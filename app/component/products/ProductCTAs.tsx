import Link from 'next/link';

export function ProductCTAs({
  slug,
  className = '',
}: {
  slug: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Link
        href={`/configure?product=${slug}`}
        className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold"
      >
        Get started
      </Link>
      <Link
        href="/contact"
        className="inline-flex min-h-11 items-center rounded-full border border-glass-border px-5 text-sm font-medium text-on-surface hover:border-surface-tint"
      >
        Talk to our team
      </Link>
    </div>
  );
}
