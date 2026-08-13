import { useMemo, useState } from 'react'
import { Search, ArrowUpDown, Download, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { ORDER_STATUSES } from '../data/orders'
import { exportToCSV } from '../utils/csv'

export default function Orders() {
  const { orders, updateOrderStatus } = useStore()
  const { showToast } = useToast()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortKey, setSortKey] = useState('date')
  const [sortDir, setSortDir] = useState('desc')

  const filtered = useMemo(() => {
    let list = orders.filter((o) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q)
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter
      return matchesQuery && matchesStatus
    })
    list = [...list].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey]
      if (typeof av === 'string' && sortKey !== 'date') { av = av.toLowerCase(); bv = bv.toLowerCase() }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [orders, query, statusFilter, sortKey, sortDir])

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const handleStatusChange = (order, status) => {
    updateOrderStatus(order.id, status)
    showToast(`${order.id} marked as ${status}`)
  }

  const hasActiveFilters = statusFilter !== 'All' || query
  const clearFilters = () => { setQuery(''); setStatusFilter('All') }

  const handleExport = () => {
    exportToCSV('orders.csv', filtered.map((o) => ({
      OrderID: o.id, Customer: o.customer, Product: o.product, Date: o.date,
      Amount: o.amount, Payment: o.payment, Status: o.status,
    })))
    showToast('Orders exported to CSV')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Orders</h2>
          <p className="text-sm text-ink-500 mt-1">{filtered.length} of {orders.length} orders</p>
        </div>
        <button className="btn-secondary" onClick={handleExport}><Download size={15} /> Export</button>
      </div>

      <div className="card p-4 flex flex-col lg:flex-row gap-3">
        <div className="flex items-center gap-2 bg-paper-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 flex-1">
          <Search size={16} className="text-ink-400 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order ID, customer, or product..."
            className="bg-transparent outline-none text-sm text-ink-800 dark:text-paper-100 placeholder:text-ink-400 w-full"
          />
        </div>
        <div className="flex gap-2">
          <select className="input-field !w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Status</option>
            {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {hasActiveFilters && <button onClick={clearFilters} className="btn-secondary !px-3"><X size={14} /> Clear</button>}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="text-left ledger-rule">
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('id')}>Order ID <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('customer')}>Customer <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3 hidden md:table-cell">Items</th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('date')}>Date <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('amount')}>Amount <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3 hidden sm:table-cell">Payment</th>
                <th className="label-text font-medium px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="ledger-rule last:border-0 hover:bg-ink-50/60 dark:hover:bg-ink-800/40 transition-colors">
                  <td className="px-5 py-3 font-mono text-xs text-ink-700 dark:text-paper-200 whitespace-nowrap">{o.id}</td>
                  <td className="px-5 py-3 font-medium text-ink-800 dark:text-paper-100 whitespace-nowrap">{o.customer}</td>
                  <td className="px-5 py-3 text-ink-500 hidden md:table-cell">{o.items}</td>
                  <td className="px-5 py-3 text-ink-500 whitespace-nowrap">{o.date}</td>
                  <td className="px-5 py-3 font-mono text-ink-800 dark:text-paper-100 whitespace-nowrap">₹{o.amount.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3 text-ink-500 hidden sm:table-cell whitespace-nowrap">{o.payment}</td>
                  <td className="px-5 py-3">
                    <div className="relative inline-block">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatusChange(o, e.target.value)}
                        className="appearance-none text-xs font-medium rounded-full pl-2.5 pr-6 py-1 border-0 bg-ink-50 dark:bg-ink-800 text-ink-700 dark:text-paper-200 focus:outline-none focus:ring-2 focus:ring-gold-500 cursor-pointer"
                      >
                        {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-ink-500">No orders match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
