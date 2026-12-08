'use client';

import { FormEvent, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { fieldClass } from '../../component/UIComponents';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') || '/admin';
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || 'Sign-in failed.');
        return;
      }
      router.replace(next.startsWith('/admin') ? next : '/admin');
      router.refresh();
    } catch {
      setError('Sign-in failed.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center band-ocean px-5">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl border border-glass-border bg-surface/40 p-8"
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">
          Vessel operations
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-on-surface">
          Admin sign-in
        </h1>
        <p className="mt-2 text-sm text-on-surface-variant">
          Staff access to catalogue, orders, contracts, and deployments.
        </p>

        <label className="mt-8 block">
          <span className="font-mono text-[11px] uppercase tracking-wide text-on-surface-variant">
            Password
          </span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={`${fieldClass} mt-2`}
          />
        </label>

        {error ? (
          <p className="mt-3 text-sm text-red-300" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="btn-primary-bloom mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold disabled:opacity-60"
        >
          {pending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center band-ocean text-on-surface-variant">
          Loading…
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
