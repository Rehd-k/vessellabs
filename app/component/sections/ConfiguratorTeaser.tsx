import Link from 'next/link';

export function ConfiguratorTeaser() {
  return (
    <section id="configure" className="band-ice px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
          Chart your course
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          Configure your solution. See the price. Ready for departure.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
          Choose your industry, scale, package and modules. Transparent pricing from day one — no
          waiting on a quotation to understand what you&apos;re buying.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/configure"
            className="btn-primary-bloom inline-flex min-h-12 items-center rounded-full px-6 text-sm font-semibold"
          >
            Open the configurator
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center rounded-full border border-glass-border px-6 text-sm font-medium text-on-surface hover:border-surface-tint"
          >
            Prefer a conversation?
          </Link>
        </div>
      </div>
    </section>
  );
}
