import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function StatCard({ icon: Icon, label, value, change, prevLabel, accent = 'gold' }) {
  const positive = change >= 0
  const accentBg = {
    gold: 'bg-gold-500/10 text-gold-600 dark:text-gold-400',
    sky: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    violet: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  }[accent]

  return (
    <div className="card p-5 flex flex-col gap-4 hover:shadow-md dark:hover:shadow-soft-dark transition-shadow">
      <div className="flex items-start justify-between">
        <p className="label-text">{label}</p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${accentBg}`}>
          <Icon size={17} strokeWidth={2} />
        </div>
      </div>
      <p className="font-display font-semibold text-2xl sm:text-[28px] text-ink-900 dark:text-paper-50 tabular-nums">
        {value}
      </p>
      <div className="flex items-center gap-2 text-xs">
        <span className={`inline-flex items-center gap-0.5 font-semibold font-mono ${positive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {Math.abs(change)}%
        </span>
        <span className="text-ink-500">{prevLabel}</span>
      </div>
    </div>
  )
}
