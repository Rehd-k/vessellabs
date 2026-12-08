'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const STATUSES = ['new', 'reviewing', 'closed'] as const;

export function EnquiryStatusEditor({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [pending, setPending] = useState(false);

  async function save(next: string) {
    setPending(true);
    setCurrent(next);
    try {
      await fetch('/api/admin/enquiries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: next }),
      });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <select
      value={current}
      disabled={pending}
      onChange={(event) => void save(event.target.value)}
      className="rounded-lg border border-glass-border bg-surface px-2 py-1.5 font-mono text-xs text-on-surface"
    >
      {STATUSES.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}
