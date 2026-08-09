import { WorkflowAutomationDiagram } from "../Diagrams";

export const AutomationSection = () => {
  return (
    <section id="automation" className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-40 mesh-gradient" />

      <div className="relative z-10 mx-auto max-w-container-max px-5 md:px-12 xl:px-20">
        <div className="glass-card grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl p-6 md:gap-16 md:p-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <WorkflowAutomationDiagram />
          </div>
          <div className="order-1 lg:order-2">
            <div className="mb-6 inline-block rounded-full border border-surface-tint/30 bg-surface-tint/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-surface-tint">
              Autopilot Engaged
            </div>
            <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">
              Smooth Sailing Workflows
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-on-surface-variant">
              Each Vessel product automates the currents of your business. With Helty, a patient visit flows smoothly
              from check-in to billing without your crew having to row manually.
            </p>
            <p className="mb-8 text-lg leading-relaxed text-on-surface-variant">
              Your crew focuses on what they do best, while our purpose-built autopilot handles the repetitive admin in
              the background.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="data-pulse h-2 w-2 rounded-full bg-surface-tint" />
                <span className="font-mono text-sm text-on-surface-variant">Real-time visit orchestration active</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="data-pulse h-2 w-2 rounded-full bg-secondary" style={{ animationDelay: '1s' }} />
                <span className="font-mono text-sm text-on-surface-variant">Crew notified at every handoff</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="data-pulse h-2 w-2 rounded-full bg-amber-400" style={{ animationDelay: '2s' }} />
                <span className="font-mono text-sm text-on-surface-variant">Billing & claims autopiloted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
