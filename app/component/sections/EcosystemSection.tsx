import { AppEcosystemDiagram } from "../Diagrams";

export const EcosystemSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <AppEcosystemDiagram />
      </div>
    </section>
  );
};
