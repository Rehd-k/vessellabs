'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const STATUSES = ['documented', 'proposed', 'enterprise'] as const;

export function PricingStatusEditor({
  productId,
  status,
  disclaimer,
  catalogueVersion,
}: {
  productId: string;
  status: string;
  disclaimer: string | null;
  catalogueVersion: number;
}) {
  const router = useRouter();
  const [currentStatus, setCurrentStatus] = useState(status);
  const [currentDisclaimer, setCurrentDisclaimer] = useState(disclaimer ?? '');
  const [version, setVersion] = useState(catalogueVersion);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save() {
    setPending(true);
    setMessage(null);
    try {
      const response = await fetch('/api/admin/pricing', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          status: currentStatus,
          disclaimer: currentDisclaimer,
        }),
      });
      const data = (await response.json()) as {
        error?: string;
        catalogueVersion?: number;
      };
      if (!response.ok) {
        setMessage(data.error || 'Save failed');
        return;
      }
      if (typeof data.catalogueVersion === 'number') setVersion(data.catalogueVersion);
      setMessage(`Saved — catalogue version ${data.catalogueVersion}`);
      router.refresh();
    } catch {
      setMessage('Save failed');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded-2xl border border-glass-border bg-surface/80 p-5">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
        Catalogue v{version}
      </p>
      <label className="mt-4 block">
        <span className="font-mono text-[11px] uppercase tracking-wide text-on-surface-variant">
          Status
        </span>
        <select
          value={currentStatus}
          onChange={(event) => setCurrentStatus(event.target.value)}
          className="mt-2 w-full rounded-xl border border-glass-border bg-surface px-3 py-2 text-sm text-on-surface"
        >
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-4 block">
        <span className="font-mono text-[11px] uppercase tracking-wide text-on-surface-variant">
          Disclaimer
        </span>
        <textarea
          value={currentDisclaimer}
          onChange={(event) => setCurrentDisclaimer(event.target.value)}
          rows={3}
          className="mt-2 w-full rounded-xl border border-glass-border bg-surface px-3 py-2 text-sm text-on-surface"
        />
      </label>
      <button
        type="button"
        disabled={pending}
        onClick={() => void save()}
        className="btn-primary-bloom mt-4 inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold disabled:opacity-60"
      >
        {pending ? 'Saving…' : 'Save & bump version'}
      </button>
      {message ? <p className="mt-2 text-xs text-on-surface-variant">{message}</p> : null}
    </div>
  );
}
