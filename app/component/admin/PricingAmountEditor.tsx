'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

type MoneyRow = {
  id: string;
  name: string;
  monthly: number | 'custom';
  kind: 'tier' | 'module';
};

export function PricingAmountEditor({
  productId,
  rows,
}: {
  productId: string;
  rows: MoneyRow[];
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      rows.map((row) => [
        `${row.kind}:${row.id}`,
        row.monthly === 'custom' ? '' : String(row.monthly),
      ]),
    ),
  );
  const [custom, setCustom] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(rows.map((row) => [`${row.kind}:${row.id}`, row.monthly === 'custom'])),
  );
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function save() {
    setPending(true);
    setMessage(null);
    try {
      const updates = rows.map((row) => {
        const key = `${row.kind}:${row.id}`;
        const isCustom = custom[key];
        const parsed = Number.parseInt(values[key] ?? '', 10);
        return {
          kind: row.kind,
          id: row.id,
          monthlyCustom: isCustom,
          monthlyAmount: isCustom || !Number.isFinite(parsed) ? null : parsed,
        };
      });

      const response = await fetch('/api/admin/pricing', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, amounts: updates }),
      });
      const data = (await response.json()) as { error?: string; catalogueVersion?: number };
      if (!response.ok) {
        setMessage(data.error || 'Save failed');
        return;
      }
      setMessage(`Amounts saved , catalogue version ${data.catalogueVersion}`);
      router.refresh();
    } catch {
      setMessage('Save failed');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded-2xl border border-glass-border bg-surface/80 p-5">
      <h2 className="font-display text-lg font-semibold text-on-surface">Edit amounts (₦)</h2>
      <p className="mt-1 text-sm text-on-surface-variant">
        Changes bump the catalogue version. Signed quotations stay frozen.
      </p>
      <ul className="mt-4 space-y-3">
        {rows.map((row) => {
          const key = `${row.kind}:${row.id}`;
          return (
            <li key={key} className="grid gap-2 sm:grid-cols-[1fr_auto_auto] sm:items-center">
              <div>
                <p className="text-sm font-medium text-on-surface">{row.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wide text-on-surface-variant">
                  {row.kind}
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-on-surface-variant">
                <input
                  type="checkbox"
                  checked={Boolean(custom[key])}
                  onChange={(event) =>
                    setCustom((prev) => ({ ...prev, [key]: event.target.checked }))
                  }
                />
                Custom
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                disabled={Boolean(custom[key])}
                value={custom[key] ? '' : (values[key] ?? '')}
                onChange={(event) =>
                  setValues((prev) => ({ ...prev, [key]: event.target.value }))
                }
                className="w-full rounded-xl border border-glass-border bg-surface px-3 py-2 font-mono text-sm text-on-surface disabled:opacity-40 sm:w-36"
              />
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        disabled={pending}
        onClick={() => void save()}
        className="btn-primary-bloom mt-5 inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold disabled:opacity-50"
      >
        {pending ? 'Saving…' : 'Save amounts'}
      </button>
      {message ? (
        <p className="mt-3 text-sm text-on-surface-variant" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
