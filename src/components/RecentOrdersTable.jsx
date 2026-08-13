import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { useStore } from '../context/StoreContext'

export default function RecentOrdersTable() {
  const { orders } = useStore()
  const recent = orders.slice(0, 6)

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100 dark:border-ink-700/60">
        <div>
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Recent Orders</h3>
          <p className="text-xs text-ink-500 mt-0.5">Latest transactions across your store</p>
        </div>
        <Link to="/orders" className="text-xs font-semibold text-gold-600 dark:text-gold-400 hover:underline shrink-0">
          View all
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left ledger-rule">
              <th className="label-text font-medium px-5 py-3">Order ID</th>
              <th className="label-text font-medium px-5 py-3">Customer</th>
              <th className="label-text font-medium px-5 py-3 hidden md:table-cell">Product</th>
              <th className="label-text font-medium px-5 py-3 hidden sm:table-cell">Date</th>
              <th className="label-text font-medium px-5 py-3">Amount</th>
              <th className="label-text font-medium px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((o) => (
              <tr key={o.id} className="ledger-rule last:border-0 hover:bg-ink-50/60 dark:hover:bg-ink-800/40 transition-colors">
                <td className="px-5 py-3 font-mono text-xs text-ink-700 dark:text-paper-200 whitespace-nowrap">{o.id}</td>
                <td className="px-5 py-3 font-medium text-ink-800 dark:text-paper-100 whitespace-nowrap">{o.customer}</td>
                <td className="px-5 py-3 text-ink-500 hidden md:table-cell max-w-[220px] truncate">{o.product}</td>
                <td className="px-5 py-3 text-ink-500 hidden sm:table-cell whitespace-nowrap">{o.date}</td>
                <td className="px-5 py-3 font-mono text-ink-800 dark:text-paper-100 whitespace-nowrap">₹{o.amount.toLocaleString('en-IN')}</td>
                <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
