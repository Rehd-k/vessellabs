'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/industries', label: 'Industries' },
  { href: '/#process', label: 'How we work' },
  { href: '/about', label: 'Our story' },
  { href: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <nav className="site-chrome fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#071725]/92 py-3 backdrop-blur-xl">
      <div className="mx-auto flex max-w-container-max items-center justify-between px-5 md:px-12 xl:px-20">
        <Link href="/" className="flex items-center gap-2">
          <BrandLogo size={32} className="h-8 w-8" alt="Vessel logo" />
          <span className="font-display text-xl font-bold leading-tight tracking-tight text-[#F4F8FA]">
            Vessel
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A9BBC7] transition-colors hover:text-[#39D6C1]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/configure"
            className="btn-primary-bloom inline-flex min-h-11 items-center rounded-full px-3 py-2.5 text-sm font-semibold sm:px-5"
          >
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">Start a project</span>
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-[#F4F8FA] lg:hidden"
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
          className="border-t border-white/10 bg-[#071725] px-5 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-container-max flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-[#F4F8FA] hover:bg-white/5 hover:text-[#39D6C1]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
