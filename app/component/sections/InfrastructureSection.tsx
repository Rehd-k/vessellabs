import { Check } from "lucide-react";
import { ServerScene } from "../QuantumScene";

interface FeatureCardProps {
  title: string;
  desc: string;
}

const FeatureCard = ({ title, desc }: FeatureCardProps) => {
  return (
    <div className="glass-card group flex w-full flex-col rounded-xl p-6">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-surface-tint/10 text-surface-tint transition-colors group-hover:bg-surface-tint group-hover:text-on-primary">
        <Check size={20} strokeWidth={3} />
      </div>
      <h3 className="mb-2 font-display text-xl font-bold text-on-surface">{title}</h3>
      <p className="text-sm leading-relaxed text-on-surface-variant">{desc}</p>
    </div>
  );
};

export const InfrastructureSection = () => {
  return (
    <section className="border-t border-glass-border py-16 md:py-24">
      <div className="mx-auto grid max-w-container-max grid-cols-1 items-center gap-12 px-5 md:grid-cols-12 md:px-12 xl:px-20">
        <div className="relative h-[400px] md:col-span-6">
          <div className="glass-card absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-surface-lowest">
              <ServerScene />
            </div>
            <div className="absolute bottom-6 left-6 right-6 rounded-lg border border-glass-border bg-surface/80 p-4 backdrop-blur text-on-surface">
              <div className="mb-2 flex items-center gap-2">
                <div className="data-pulse h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Vessel Standards
                </span>
              </div>
              <div className="font-mono text-sm">Seaworthy · Secure · Nigerian-built</div>
            </div>
          </div>
        </div>
        <div className="md:col-span-6">
          <div className="mb-6 inline-block rounded-full border border-glass-border bg-surface-low px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            How We Build
          </div>
          <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">
            Seaworthy Engineering You Can Trust
          </h2>
          <p className="mb-6 text-lg leading-relaxed text-on-surface-variant">
            Every Vessel product is built on a rock-solid hull — secure cloud infrastructure, encrypted data, and
            reliable uptime to weather any storm.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FeatureCard
              title="Secure Harbor"
              desc="Enterprise-grade encryption keeping your cargo and data safe from digital pirates."
            />
            <FeatureCard
              title="Local Crew"
              desc="Lagos-based support crew that understands your currents and responds fast."
            />
          </div>
        </div>
      </div>
    </section>
  );
};
