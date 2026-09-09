'use client';

import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './sections/Footer';

export function SecondaryPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden mesh-gradient">
      <Navbar currentView="HUB" />
      <main id="main-content" className="grow pt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}
