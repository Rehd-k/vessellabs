'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV = [
  { href: '/admin', label: 'Overview', exact: true },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/pricing', label: 'Pricing' },
  { href: '/admin/customers', label: 'Customers' },
  { href: '/admin/orders', label: 'Orders' },
  { href: '/admin/contracts', label: 'Contracts' },
  { href: '/admin/deployments', label: 'Deployments' },
  { href: '/admin/enquiries', label: 'Enquiries' },
  { href: '/admin/abandoned', label: 'Abandoned' },
] as const;

function navActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '/admin';
  const router = useRouter();

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  }

  return (
    <div className="flex min-h-screen band-ocean">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-glass-border bg-[#071725] px-4 py-6 md:flex lg:w-64">
        <Link href="/admin" className="px-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-surface-tint">
            Vessel ops
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-on-surface">Admin</p>
        </Link>
        <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Admin">
          {NAV.map((item) => {
            const active = navActive(pathname, item.href, 'exact' in item ? item.exact : false);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-wide transition-colors ${
                  active
                    ? 'bg-surface-tint/15 text-surface-tint'
                    : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto space-y-2 px-2">
          <Link
            href="/"
            className="block font-mono text-[11px] uppercase tracking-wide text-on-surface-variant hover:text-surface-tint"
          >
            ← Site
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="font-mono text-[11px] uppercase tracking-wide text-on-surface-variant hover:text-horizon"
          >
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-2 overflow-x-auto border-b border-glass-border px-4 py-3 md:hidden">
          {NAV.map((item) => {
            const active = navActive(pathname, item.href, 'exact' in item ? item.exact : false);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide ${
                  active
                    ? 'bg-surface-tint/20 text-surface-tint'
                    : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => void logout()}
            className="shrink-0 rounded-full border border-glass-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wide text-on-surface-variant hover:border-horizon hover:text-horizon"
          >
            Sign out
          </button>
        </header>
        <main id="main-content" className="flex-1 band-ice px-4 py-8 md:px-8 lg:px-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
