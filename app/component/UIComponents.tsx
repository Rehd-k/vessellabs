import React from 'react';

interface MockWindowProps {
  children: React.ReactNode;
  title?: string;
  appDomain?: string;
  className?: string;
}

export const MockWindow: React.FC<MockWindowProps> = ({
  children,
  title = "Dashboard",
  appDomain = "jointhevessel.com",
  className = ""
}) => {
  return (
    <div className={`glass-card overflow-hidden rounded-xl ${className}`}>
      <div className="flex items-center gap-2 border-b border-glass-border bg-surface-low/80 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-400/80"></div>
          <div className="h-3 w-3 rounded-full bg-amber-400/80"></div>
          <div className="h-3 w-3 rounded-full bg-emerald-400/80"></div>
        </div>
        <div className="ml-4 flex-1 rounded-md bg-surface px-3 py-1 text-xs font-medium text-on-surface-variant">
          {appDomain}/{title.toLowerCase().replace(/\s/g, '-')}
        </div>
      </div>
      <div className="min-h-[300px] bg-surface-lowest/40 p-4">
        {children}
      </div>
    </div>
  );
};

export const SectionBadge: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[0.7rem] font-medium tracking-[0.14em] uppercase ${className}`}>
    {children}
  </span>
);

export const fieldClass =
  'w-full rounded-lg border border-glass-border bg-surface-low px-4 py-3 text-on-surface transition-all focus:border-surface-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-surface-tint';

export const PrimaryButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  colorClass?: string;
}> = ({ children, onClick, className = "", colorClass = "btn-primary-bloom" }) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-95 ${colorClass} ${className}`}
  >
    {children}
  </button>
);

export const GridCard: React.FC<{
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
}> = ({ title, description, icon, className = "" }) => (
  <div className={`glass-card group relative overflow-hidden rounded-2xl p-6 ${className}`}>
    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-high text-on-surface-variant transition-transform group-hover:scale-110">
      {icon}
    </div>
    <h3 className="mb-2 font-display text-lg font-semibold text-on-surface">{title}</h3>
    <p className="text-sm leading-relaxed text-on-surface-variant">{description}</p>
  </div>
);
