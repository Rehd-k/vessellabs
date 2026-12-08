import Link from 'next/link';
import { FLEET } from '@/lib/commerce';

const HIGHLIGHTS = FLEET.filter((p) =>
  ['helty', 'avira-suite', 'shelf-sense', 'super-staff'].includes(p.id),
);

export function Portfolio() {
  return (
    <section id="portfolio" className="band-ocean px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          We&apos;ve been building vessels. Here are some of the destinations.
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-on-surface-variant">
          Real products across healthcare, hospitality, retail and education — not a logo wall.
          Authentic screenshots will land here as assets are prepared.
        </p>

        <div className="mt-12 space-y-8">
          {HIGHLIGHTS.map((product) => (
            <article
              key={product.id}
              className="grid gap-6 overflow-hidden rounded-3xl border border-glass-border bg-surface/30 md:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="flex min-h-56 items-end bg-gradient-to-br from-[#102C40] to-[#071725] p-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-tint">
                    {product.industryLabel}
                  </p>
                  <p className="mt-3 font-display text-3xl font-semibold text-on-surface">
                    {product.name}
                  </p>
                </div>
              </div>
              <div className="flex flex-col justify-center p-8">
                <h3 className="font-display text-xl font-semibold text-on-surface">
                  The challenge
                </h3>
                <p className="mt-2 text-sm text-on-surface-variant">
                  Organisations in {product.industryLabel.toLowerCase()} needed operational systems
                  built around how they actually work — not generic tools forced into the wrong shape.
                </p>
                <h3 className="mt-6 font-display text-xl font-semibold text-on-surface">
                  What Vessel engineered
                </h3>
                <p className="mt-2 text-sm text-on-surface-variant">{product.description}</p>
                <Link
                  href={`/products/${product.slug}`}
                  className="mt-6 text-sm font-medium text-surface-tint hover:underline"
                >
                  Explore {product.name} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
