'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function ProductAvailabilityToggle({
  productId,
  available,
}: {
  productId: string;
  available: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState(available);
  const [pending, setPending] = useState(false);

  async function toggle() {
    setPending(true);
    const next = !value;
    try {
      const response = await fetch('/api/admin/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: productId, available: next }),
      });
      if (!response.ok) throw new Error('Failed');
      setValue(next);
      router.refresh();
    } catch {
      // keep previous
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => void toggle()}
      className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wide ${
        value ? 'bg-emerald-500/15 text-emerald-700' : 'bg-red-500/10 text-red-700'
      }`}
    >
      {value ? 'Available' : 'Hidden'}
    </button>
  );
}
