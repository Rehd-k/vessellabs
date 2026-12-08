import { AppEcosystemDiagram } from "../Diagrams";

export const EcosystemSection = () => {
  return (
    <section className="band-ice py-20 md:py-28">
      <div className="mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <AppEcosystemDiagram />
      </div>
    </section>
  );
};
