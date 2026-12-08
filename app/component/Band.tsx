import type { ReactNode } from 'react';

export function OceanSection({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`band-ocean px-5 py-20 md:px-12 md:py-28 xl:px-20 ${className}`}>
      {children}
    </section>
  );
}

export function IceSection({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`band-ice px-5 py-20 md:px-12 md:py-28 xl:px-20 ${className}`}>
      {children}
    </section>
  );
}

export function OceanCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass-card rounded-2xl ${className}`}>{children}</div>
  );
}

export function IceCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`ice-card rounded-2xl ${className}`}>{children}</div>;
}
