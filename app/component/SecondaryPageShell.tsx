'use client';

import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './sections/Footer';

export function SecondaryPageShell({
  children,
  rhythm = 'alternate',
}: {
  children: ReactNode;
  rhythm?: 'alternate' | 'ice';
}) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-background">
      <Navbar />
      <main
        id="main-content"
        className={rhythm === 'ice' ? 'band-ice grow pt-24' : 'band-sequence grow'}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
