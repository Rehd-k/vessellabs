import Link from 'next/link';

export function FinalCTA() {
  return (
    <section
      id="set-sail"
      className="relative overflow-hidden px-5 py-24 md:px-12 md:py-32 xl:px-20"
      style={{
        background:
          'radial-gradient(ellipse at 60% 70%, #143448 0%, #0C2434 35%, #071725 75%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
        <div className="absolute bottom-0 left-1/2 h-40 w-[120%] -translate-x-1/2 bg-gradient-to-t from-[#39D6C1]/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-container-max text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F8FA] md:text-5xl lg:text-6xl">
          Your next destination is waiting.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-[#A9BBC7]">
          Whether you need an existing solution, a complete digital transformation or something
          built from the ground up, we&apos;re ready to engineer the journey with you.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/configure"
            className="btn-primary-bloom inline-flex min-h-12 w-full items-center justify-center rounded-full px-8 text-sm font-semibold sm:w-auto"
          >
            Find your solution
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/20 px-8 text-sm font-semibold text-[#F4F8FA] transition-colors hover:border-[#39D6C1] hover:text-[#39D6C1] sm:w-auto"
          >
            Talk to our team
          </Link>
        </div>

        <p className="mt-16 font-display text-lg font-semibold text-[#F4F8FA]">
          Vessel. Technology that takes you further.
        </p>
      </div>
    </section>
  );
}
