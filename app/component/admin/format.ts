export function formatNaira(amount: number | null | undefined): string {
  if (amount == null || Number.isNaN(amount)) return ',';
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(value: string | Date | null | undefined): string {
  if (!value) return ',';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return ',';
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Lagos',
  }).format(date);
}

export function statusTone(status: string): string {
  switch (status) {
    case 'paid':
    case 'signed':
    case 'live':
    case 'closed':
      return 'bg-emerald-500/15 text-emerald-300';
    case 'awaiting_payment':
    case 'awaiting_signature':
    case 'reviewing':
    case 'implementation':
    case 'training':
    case 'account_created':
      return 'bg-horizon/20 text-horizon';
    case 'cancelled':
    case 'void':
      return 'bg-red-500/15 text-red-300';
    case 'consultation':
    case 'queued':
    case 'new':
    case 'draft':
    case 'sent':
    default:
      return 'bg-surface-tint/15 text-surface-tint';
  }
}
