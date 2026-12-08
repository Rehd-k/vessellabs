import { ROIChart } from "../Diagrams";

export const ROISection = () => {
  return (
    <section id="growth" className="band-ice py-20 md:py-28">
      <div className="mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <div className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
          <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">
            Anchored in Real Results
          </h2>
          <p className="text-lg leading-relaxed text-on-surface-variant">
            From hospitals to supermarkets, our fleet delivers steady growth, safe harbor, and operational clarity.
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          <ROIChart />
        </div>
      </div>
    </section>
  );
};
