import { AlertTriangle, PackageX } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function InventoryAlert({ limit }) {
  const { lowStockAlerts } = useStore()
  const alerts = limit ? lowStockAlerts.slice(0, limit) : lowStockAlerts

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Inventory Alerts</h3>
          <p className="text-xs text-ink-500 mt-0.5">{lowStockAlerts.length} item{lowStockAlerts.length !== 1 ? 's' : ''} need attention</p>
        </div>
        <div className="w-9 h-9 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
          <AlertTriangle size={17} />
        </div>
      </div>
      <div className="space-y-3">
        {alerts.length === 0 && (
          <p className="text-sm text-ink-500 text-center py-6">All stock levels look healthy.</p>
        )}
        {alerts.map((p) => (
          <div key={p.id} className="flex items-center gap-3 pb-3 border-b border-ink-50 dark:border-ink-800 last:border-0 last:pb-0">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
              p.stockStatus === 'Out of Stock' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
            }`}>
              <PackageX size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-ink-800 dark:text-paper-100 truncate">{p.name}</p>
              <p className="text-xs text-ink-500">
                {p.stockStatus === 'Out of Stock' ? 'Out of stock' : `Only ${p.stock} units remaining`}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
