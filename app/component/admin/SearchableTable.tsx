'use client';

import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { DataTable } from './AdminTable';

export interface SearchableTableRow {
  cells: ReactNode[];
  searchText: string;
}

export function SearchableTable({
  columns,
  rows,
  empty = 'No records yet.',
  pageSize = 25,
}: {
  columns: string[];
  rows: SearchableTableRow[];
  empty?: string;
  pageSize?: number;
}) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return rows;
    return rows.filter((row) => row.searchText.toLowerCase().includes(normalizedQuery));
  }, [query, rows]);

  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / safePageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const visibleRows = filteredRows
    .slice(currentPage * safePageSize, (currentPage + 1) * safePageSize)
    .map((row) => row.cells);

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="sr-only">Search table</span>
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
          placeholder="Search…"
          className="w-full rounded-xl border border-glass-border bg-surface px-4 py-2.5 text-sm text-on-surface outline-none transition-colors placeholder:text-on-surface-variant focus:border-surface-tint sm:max-w-sm"
        />
      </label>

      <DataTable
        columns={columns}
        empty={query ? 'No matching records.' : empty}
        rows={visibleRows}
      />

      {filteredRows.length > safePageSize ? (
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-on-surface-variant">
            Page {currentPage + 1} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPage((value) => Math.max(0, value - 1))}
              disabled={currentPage === 0}
              className="rounded-lg border border-glass-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-on-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((value) => Math.min(totalPages - 1, value + 1))}
              disabled={currentPage === totalPages - 1}
              className="rounded-lg border border-glass-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-on-surface disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
