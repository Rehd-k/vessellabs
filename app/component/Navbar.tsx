'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { ViewState } from '../../types';
import Image from 'next/image';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  currentView?: ViewState;
  onBack?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView = 'HUB', onBack }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solid = scrolled || currentView !== 'HUB';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-glass-border bg-surface/30 py-3 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-container-max items-center justify-between px-5 md:px-12 xl:px-20">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <Image
            src="/icon.svg"
            alt="Vessel logo"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-tight text-primary leading-tight">
              Vessel
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-wide text-on-surface-variant sm:block">
              by Vessel Studio
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          {currentView !== 'HUB' && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="hidden items-center text-sm font-medium text-on-surface-variant transition-colors hover:text-primary md:flex"
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Back to Fleet
            </button>
          )}

          <ThemeToggle />

          <Link
            href="/request-demo"
            className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest sm:px-5 sm:text-xs"
          >
            Request Demo
          </Link>
        </div>
      </div>
    </nav>
  );
};
