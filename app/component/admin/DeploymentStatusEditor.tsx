'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const DEPLOYMENT_STATUSES = [
  'queued',
  'account_created',
  'implementation',
  'training',
  'live',
] as const;

type DeploymentStatus = (typeof DEPLOYMENT_STATUSES)[number];

export function DeploymentStatusEditor({
  id,
  status,
  notes,
}: {
  id: string;
  status: DeploymentStatus | string;
  notes: string | null;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [currentNotes, setCurrentNotes] = useState(notes ?? '');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setPending(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/deployments/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: current, notes: currentNotes }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || 'Update failed');
        return;
      }
      router.refresh();
    } catch {
      setError('Update failed');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <select
        value={current}
        onChange={(event) => setCurrent(event.target.value as DeploymentStatus)}
        className="w-full rounded-lg border border-glass-border bg-surface px-2 py-1.5 font-mono text-xs text-on-surface"
      >
        {DEPLOYMENT_STATUSES.map((item) => (
          <option key={item} value={item}>
            {item.replace(/_/g, ' ')}
          </option>
        ))}
      </select>
      <input
        value={currentNotes}
        onChange={(event) => setCurrentNotes(event.target.value)}
        placeholder="Notes"
        className="w-full rounded-lg border border-glass-border bg-surface px-2 py-1.5 text-xs text-on-surface"
      />
      <button
        type="button"
        disabled={pending}
        onClick={() => void save()}
        className="font-mono text-[10px] uppercase tracking-wide text-surface-tint hover:underline disabled:opacity-50"
      >
        {pending ? 'Saving…' : 'Update'}
      </button>
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
