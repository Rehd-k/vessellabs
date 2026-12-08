const PRINCIPLES = [
  {
    title: 'Purpose-built',
    body: 'Technology designed around real operational needs.',
  },
  {
    title: 'Scalable',
    body: 'Solutions that grow alongside your organisation.',
  },
  {
    title: 'Connected',
    body: 'Systems designed to communicate and work together.',
  },
  {
    title: 'Long-term partnership',
    body: "We don't disappear after deployment.",
  },
] as const;

export function WhyVessel() {
  return (
    <section id="why" className="band-ocean px-5 py-20 md:px-12 md:py-28 xl:px-20">
      <div className="mx-auto max-w-container-max">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight text-on-surface md:text-5xl">
          Built for where you are. Engineered for where you&apos;re going.
        </h2>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-xl font-semibold text-on-surface">{item.title}</h3>
              <p className="mt-3 text-on-surface-variant">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
