import { statusTone } from './format';

export function AdminPageHeader({
  eyebrow = 'Operations',
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-surface-tint">{eyebrow}</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-on-surface">
        {title}
      </h1>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm text-on-surface-variant">{description}</p>
      ) : null}
    </header>
  );
}

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${statusTone(status)}`}
    >
      {status.replace(/_/g, ' ')}
    </span>
  );
}

export function AdminCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-glass-border bg-surface/80 p-5 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function DataTable({
  columns,
  rows,
  empty = 'No records yet.',
}: {
  columns: string[];
  rows: React.ReactNode[][];
  empty?: string;
}) {
  if (!rows.length) {
    return (
      <AdminCard>
        <p className="text-sm text-on-surface-variant">{empty}</p>
      </AdminCard>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-glass-border bg-surface/80 shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-glass-border bg-surface-low/60">
          <tr>
            {columns.map((column) => (
              <th
                key={column}
                className="px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-b border-glass-border/70 last:border-0">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3 align-top text-on-surface">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function KpiTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <AdminCard>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-on-surface-variant">
        {label}
      </p>
      <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-on-surface md:text-3xl">
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-on-surface-variant">{hint}</p> : null}
    </AdminCard>
  );
}
