const STYLES = {
  // Order statuses
  Pending: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  Processing: 'bg-sky-500/10 text-sky-700 dark:text-sky-400',
  Shipped: 'bg-violet-500/10 text-violet-700 dark:text-violet-400',
  Delivered: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Cancelled: 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
  // Product statuses
  Active: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Draft: 'bg-ink-500/10 text-ink-600 dark:text-ink-400',
  Archived: 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
  // Stock statuses
  'In Stock': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  'Low Stock': 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  'Out of Stock': 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
  // Customer statuses
  VIP: 'bg-gold-500/15 text-gold-700 dark:text-gold-400',
  New: 'bg-sky-500/10 text-sky-700 dark:text-sky-400',
  Inactive: 'bg-ink-500/10 text-ink-600 dark:text-ink-400',
}

const DOT = {
  'In Stock': 'bg-emerald-500',
  'Low Stock': 'bg-amber-500',
  'Out of Stock': 'bg-rose-500',
}

export default function StatusBadge({ status, dot = false }) {
  const style = STYLES[status] || 'bg-ink-500/10 text-ink-600 dark:text-ink-400'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${style}`}>
      {dot && DOT[status] && <span className={`w-1.5 h-1.5 rounded-full ${DOT[status]}`} />}
      {status}
    </span>
  )
}
