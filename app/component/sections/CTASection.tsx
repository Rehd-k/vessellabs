import Link from 'next/link';

export const CTASection = () => {
  return (
    <section className="border-t border-glass-border py-16 md:py-24">
      <div className="mx-auto max-w-container-max px-5 text-center md:px-12 xl:px-20">
        <div className="glass-card relative overflow-hidden rounded-3xl px-6 py-14 md:px-12">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent-cyan/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent-violet/10 blur-3xl" />
          <h2 className="relative mb-6 font-display text-3xl font-bold text-primary md:text-5xl">
            Ready to set sail?
          </h2>
          <p className="relative mx-auto mb-10 max-w-2xl text-lg text-on-surface-variant md:text-xl">
            Tell us about your industry and we&apos;ll show you the Vessel built to navigate it.
          </p>
          <div className="relative flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/request-demo"
              className="btn-primary-bloom rounded-full px-8 py-4 text-lg font-bold"
            >
              All Aboard (Request Demo)
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-glass-border-hover bg-glass px-8 py-4 text-lg font-semibold text-on-surface transition-all hover:bg-glass-hover"
            >
              Signal Our Crew
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
