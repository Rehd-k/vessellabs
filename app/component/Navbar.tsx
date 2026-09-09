'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, Menu, X } from 'lucide-react';
import { ViewState } from '../../types';
import { ThemeToggle } from './ThemeToggle';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentView?: ViewState;
  onBack?: () => void;
}

const NAV_LINKS = [
  { href: '/#products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentView = 'HUB', onBack }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const solid = scrolled || currentView !== 'HUB' || menuOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-glass-border bg-surface/30 py-3 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-container-max items-center justify-between px-5 md:px-12 xl:px-20">
        <Link href="/" className="flex items-center gap-2">
          <BrandLogo size={32} className="h-8 w-8" alt="Vessel logo" />
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold leading-tight tracking-tight text-primary">
              Vessel
            </span>
            <span className="hidden text-xs font-medium text-on-surface-variant sm:block">
              by Vessel Studio
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {currentView !== 'HUB' && onBack && (
            <button
              type="button"
              onClick={onBack}
              className="hidden min-h-11 items-center text-sm font-medium text-on-surface-variant transition-colors hover:text-primary md:flex"
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Back to products
            </button>
          )}

          <ThemeToggle />

          <Link
            href="/request-demo"
            className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-3 py-2.5 text-sm font-semibold sm:px-5"
          >
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Request a demo</span>
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant/40 text-on-surface lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="site-menu"
          className="border-t border-glass-border bg-surface/95 px-5 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-container-max flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-on-surface hover:bg-glass-hover hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {currentView !== 'HUB' && onBack && (
              <button
                type="button"
                onClick={() => {
                  onBack();
                  setMenuOpen(false);
                }}
                className="flex min-h-11 items-center rounded-lg px-3 text-left text-base font-medium text-on-surface hover:bg-glass-hover hover:text-primary md:hidden"
              >
                Back to products
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
