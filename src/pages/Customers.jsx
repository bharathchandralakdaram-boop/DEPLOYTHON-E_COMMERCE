import { useMemo, useState } from 'react'
import { Search, ArrowUpDown, Download, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import StatusBadge from '../components/StatusBadge'
import { exportToCSV } from '../utils/csv'

const STATUSES = ['Active', 'VIP', 'New', 'Inactive']

export default function Customers() {
  const { customers } = useStore()
  const { showToast } = useToast()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortKey, setSortKey] = useState('totalSpent')
  const [sortDir, setSortDir] = useState('desc')

  const filtered = useMemo(() => {
    let list = customers.filter((c) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter
      return matchesQuery && matchesStatus
    })
    list = [...list].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey]
      if (typeof av === 'string') { av = av.toLowerCase(); bv = bv.toLowerCase() }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [customers, query, statusFilter, sortKey, sortDir])

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const hasActiveFilters = statusFilter !== 'All' || query
  const clearFilters = () => { setQuery(''); setStatusFilter('All') }

  const handleExport = () => {
    exportToCSV('customers.csv', filtered.map((c) => ({
      Name: c.name, Email: c.email, Orders: c.orders, TotalSpent: c.totalSpent, LastOrder: c.lastOrder, Status: c.status,
    })))
    showToast('Customers exported to CSV')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Customers</h2>
          <p className="text-sm text-ink-500 mt-1">{filtered.length} of {customers.length} customers</p>
        </div>
        <button className="btn-secondary" onClick={handleExport}><Download size={15} /> Export</button>
      </div>

      <div className="card p-4 flex flex-col lg:flex-row gap-3">
        <div className="flex items-center gap-2 bg-paper-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 flex-1">
          <Search size={16} className="text-ink-400 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="bg-transparent outline-none text-sm text-ink-800 dark:text-paper-100 placeholder:text-ink-400 w-full"
          />
        </div>
        <div className="flex gap-2">
          <select className="input-field !w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Status</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {hasActiveFilters && <button onClick={clearFilters} className="btn-secondary !px-3"><X size={14} /> Clear</button>}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[760px]">
            <thead>
              <tr className="text-left ledger-rule">
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('name')}>Customer <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3 hidden md:table-cell">Email</th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('orders')}>Orders <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('totalSpent')}>Total Spent <ArrowUpDown size={12} /></button>
                </th>
                <th className="label-text font-medium px-5 py-3 hidden sm:table-cell">Last Order</th>
                <th className="label-text font-medium px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="ledger-rule last:border-0 hover:bg-ink-50/60 dark:hover:bg-ink-800/40 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(c.name)}`} alt="" className="w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 shrink-0" />
                      <p className="font-medium text-ink-800 dark:text-paper-100 whitespace-nowrap">{c.name}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-500 hidden md:table-cell">{c.email}</td>
                  <td className="px-5 py-3 font-mono text-ink-800 dark:text-paper-100">{c.orders}</td>
                  <td className="px-5 py-3 font-mono text-ink-800 dark:text-paper-100 whitespace-nowrap">₹{c.totalSpent.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3 text-ink-500 hidden sm:table-cell whitespace-nowrap">{c.lastOrder}</td>
                  <td className="px-5 py-3"><StatusBadge status={c.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-12 text-center text-sm text-ink-500">No customers match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
