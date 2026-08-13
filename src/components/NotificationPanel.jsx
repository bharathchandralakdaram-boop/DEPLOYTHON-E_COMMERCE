import { useEffect, useRef } from 'react'
import { PackageCheck, AlertTriangle, RefreshCw, Truck } from 'lucide-react'
import { useStore } from '../context/StoreContext'

const ICONS = {
  order: PackageCheck,
  stock: AlertTriangle,
  product: RefreshCw,
  shipping: Truck,
}

export default function NotificationPanel({ open, onClose }) {
  const { notifications, markAllRead } = useStore()
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    if (open) document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={ref}
      className="absolute right-0 top-12 w-80 max-w-[90vw] card animate-scale-in origin-top-right overflow-hidden z-50"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100 dark:border-ink-700/60">
        <p className="font-display font-semibold text-sm text-ink-900 dark:text-paper-50">Notifications</p>
        <button onClick={markAllRead} className="text-xs font-medium text-gold-600 dark:text-gold-400 hover:underline">
          Mark all read
        </button>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 && (
          <p className="text-sm text-ink-500 px-4 py-6 text-center">You're all caught up.</p>
        )}
        {notifications.map((n) => {
          const Icon = ICONS[n.type] || PackageCheck
          return (
            <div
              key={n.id}
              className={`flex items-start gap-3 px-4 py-3 border-b border-ink-50 dark:border-ink-800 last:border-0 ${!n.read ? 'bg-gold-500/5' : ''}`}
            >
              <div className="w-8 h-8 rounded-full bg-ink-50 dark:bg-ink-800 flex items-center justify-center shrink-0 mt-0.5">
                <Icon size={15} className="text-gold-600 dark:text-gold-400" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-800 dark:text-paper-100">{n.title}</p>
                <p className="text-xs text-ink-500 mt-0.5">{n.body}</p>
                <p className="text-[11px] text-ink-400 mt-1">{n.time}</p>
              </div>
              {!n.read && <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0 mt-1.5" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
