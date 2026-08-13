import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { getStockStatus } from '../data/products'
import StatusBadge from '../components/StatusBadge'
import InventoryAlert from '../components/InventoryAlert'

export default function Inventory() {
  const { products } = useStore()
  const [query, setQuery] = useState('')

  const rows = useMemo(() => {
    return products
      .filter((p) => {
        const q = query.trim().toLowerCase()
        return !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
      })
      .map((p) => ({ ...p, stockStatus: getStockStatus(p.stock, p.minStock) }))
  }, [products, query])

  const counts = useMemo(() => ({
    inStock: rows.filter((r) => r.stockStatus === 'In Stock').length,
    lowStock: rows.filter((r) => r.stockStatus === 'Low Stock').length,
    outOfStock: rows.filter((r) => r.stockStatus === 'Out of Stock').length,
  }), [rows])

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Inventory</h2>
        <p className="text-sm text-ink-500 mt-1">Monitor stock levels across your catalog</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4">
          <p className="label-text mb-1.5">In Stock</p>
          <p className="font-display font-semibold text-xl text-emerald-600 dark:text-emerald-400">{counts.inStock}</p>
        </div>
        <div className="card p-4">
          <p className="label-text mb-1.5">Low Stock</p>
          <p className="font-display font-semibold text-xl text-amber-600 dark:text-amber-400">{counts.lowStock}</p>
        </div>
        <div className="card p-4">
          <p className="label-text mb-1.5">Out of Stock</p>
          <p className="font-display font-semibold text-xl text-rose-600 dark:text-rose-400">{counts.outOfStock}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center gap-2 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 card !shadow-none">
            <Search size={16} className="text-ink-400 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or SKU..."
              className="bg-transparent outline-none text-sm text-ink-800 dark:text-paper-100 placeholder:text-ink-400 w-full"
            />
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[700px]">
                <thead>
                  <tr className="text-left ledger-rule">
                    <th className="label-text font-medium px-5 py-3">Product</th>
                    <th className="label-text font-medium px-5 py-3">SKU</th>
                    <th className="label-text font-medium px-5 py-3">Current Stock</th>
                    <th className="label-text font-medium px-5 py-3">Min. Stock</th>
                    <th className="label-text font-medium px-5 py-3">Status</th>
                    <th className="label-text font-medium px-5 py-3">Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.id} className="ledger-rule last:border-0 hover:bg-ink-50/60 dark:hover:bg-ink-800/40 transition-colors">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover bg-ink-100 dark:bg-ink-800 shrink-0" />
                          <p className="font-medium text-ink-800 dark:text-paper-100 truncate max-w-[200px]">{p.name}</p>
                        </div>
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-ink-500 whitespace-nowrap">{p.sku}</td>
                      <td className="px-5 py-3 font-mono text-ink-800 dark:text-paper-100">{p.stock}</td>
                      <td className="px-5 py-3 font-mono text-ink-500">{p.minStock}</td>
                      <td className="px-5 py-3"><StatusBadge status={p.stockStatus} dot /></td>
                      <td className="px-5 py-3 text-ink-500 whitespace-nowrap">{p.dateAdded}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr><td colSpan={6} className="px-5 py-12 text-center text-sm text-ink-500">No matching products.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <InventoryAlert />
      </div>
    </div>
  )
}
