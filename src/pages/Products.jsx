import { useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2, Eye, ArrowUpDown, Download, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { CATEGORIES, PRODUCT_STATUSES, getStockStatus } from '../data/products'
import StatusBadge from '../components/StatusBadge'
import ProductModal from '../components/ProductModal'
import ConfirmDialog from '../components/ConfirmDialog'
import Modal from '../components/Modal'
import { exportToCSV } from '../utils/csv'

const STOCK_FILTERS = ['In Stock', 'Low Stock', 'Out of Stock']

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore()
  const { showToast } = useToast()

  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [stockFilter, setStockFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortKey, setSortKey] = useState('dateAdded')
  const [sortDir, setSortDir] = useState('desc')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [viewProduct, setViewProduct] = useState(null)

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter
      const matchesStock = stockFilter === 'All' || getStockStatus(p.stock, p.minStock) === stockFilter
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter
      return matchesQuery && matchesCategory && matchesStock && matchesStatus
    })

    list = [...list].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey]
      if (sortKey === 'name') { av = av.toLowerCase(); bv = bv.toLowerCase() }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return list
  }, [products, query, categoryFilter, stockFilter, statusFilter, sortKey, sortDir])

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const openAdd = () => { setEditingProduct(null); setModalOpen(true) }
  const openEdit = (p) => { setEditingProduct(p); setModalOpen(true) }

  const handleSubmit = (data) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, data)
      showToast(`${data.name} updated successfully`)
    } else {
      addProduct(data)
      showToast(`${data.name} added to catalog`)
    }
    setModalOpen(false)
  }

  const confirmDelete = () => {
    deleteProduct(deleteTarget.id)
    showToast(`${deleteTarget.name} deleted`, 'info')
    setDeleteTarget(null)
  }

  const hasActiveFilters = categoryFilter !== 'All' || stockFilter !== 'All' || statusFilter !== 'All' || query

  const clearFilters = () => {
    setQuery(''); setCategoryFilter('All'); setStockFilter('All'); setStatusFilter('All')
  }

  const handleExport = () => {
    exportToCSV('products.csv', filtered.map((p) => ({
      ID: p.id, Name: p.name, Category: p.category, SKU: p.sku, Price: p.price,
      Stock: p.stock, Status: p.status, StockStatus: getStockStatus(p.stock, p.minStock),
    })))
    showToast('Products exported to CSV')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Products</h2>
          <p className="text-sm text-ink-500 mt-1">{filtered.length} of {products.length} products</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary" onClick={handleExport}><Download size={15} /> Export</button>
          <button className="btn-primary" onClick={openAdd}><Plus size={16} /> Add Product</button>
        </div>
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex items-center gap-2 bg-paper-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 flex-1">
            <Search size={16} className="text-ink-400 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, SKU, or category..."
              className="bg-transparent outline-none text-sm text-ink-800 dark:text-paper-100 placeholder:text-ink-400 w-full"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select className="input-field !w-auto" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="input-field !w-auto" value={stockFilter} onChange={(e) => setStockFilter(e.target.value)}>
              <option value="All">All Stock</option>
              {STOCK_FILTERS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="input-field !w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="All">All Status</option>
              {PRODUCT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="btn-secondary !px-3"><X size={14} /> Clear</button>
            )}
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="text-left ledger-rule">
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('name')}>
                    Product <ArrowUpDown size={12} />
                  </button>
                </th>
                <th className="label-text font-medium px-5 py-3">Category</th>
                <th className="label-text font-medium px-5 py-3">SKU</th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('price')}>
                    Price <ArrowUpDown size={12} />
                  </button>
                </th>
                <th className="label-text font-medium px-5 py-3">
                  <button className="flex items-center gap-1 hover:text-gold-600 dark:hover:text-gold-400" onClick={() => toggleSort('stock')}>
                    Stock <ArrowUpDown size={12} />
                  </button>
                </th>
                <th className="label-text font-medium px-5 py-3">Status</th>
                <th className="label-text font-medium px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="ledger-rule last:border-0 hover:bg-ink-50/60 dark:hover:bg-ink-800/40 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-ink-100 dark:bg-ink-800 shrink-0" />
                      <div className="min-w-0">
                        <p className="font-medium text-ink-800 dark:text-paper-100 truncate max-w-[220px]">{p.name}</p>
                        <p className="text-xs text-ink-500">{p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-600 dark:text-ink-300 whitespace-nowrap">{p.category}</td>
                  <td className="px-5 py-3 font-mono text-xs text-ink-500 whitespace-nowrap">{p.sku}</td>
                  <td className="px-5 py-3 font-mono text-ink-800 dark:text-paper-100 whitespace-nowrap">₹{p.price.toLocaleString('en-IN')}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={getStockStatus(p.stock, p.minStock)} dot />
                    <span className="text-xs text-ink-500 ml-1.5">({p.stock})</span>
                  </td>
                  <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setViewProduct(p)} className="p-1.5 rounded-md text-ink-400 hover:text-sky-600 hover:bg-sky-500/10 transition-colors" aria-label="View product"><Eye size={15} /></button>
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-md text-ink-400 hover:text-gold-600 hover:bg-gold-500/10 transition-colors" aria-label="Edit product"><Pencil size={15} /></button>
                      <button onClick={() => setDeleteTarget(p)} className="p-1.5 rounded-md text-ink-400 hover:text-rose-600 hover:bg-rose-500/10 transition-colors" aria-label="Delete product"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="px-5 py-12 text-center text-sm text-ink-500">No products match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} product={editingProduct} />
      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        title="Delete this product?"
        description={deleteTarget ? `"${deleteTarget.name}" will be permanently removed from your catalog.` : ''}
      />
      <Modal open={!!viewProduct} onClose={() => setViewProduct(null)} title="Product Details" maxWidth="max-w-md">
        {viewProduct && (
          <div className="space-y-4">
            <img src={viewProduct.image} alt={viewProduct.name} className="w-full h-40 object-cover rounded-lg bg-ink-100 dark:bg-ink-800" />
            <div>
              <h4 className="font-display font-semibold text-lg text-ink-900 dark:text-paper-50">{viewProduct.name}</h4>
              <p className="text-sm text-ink-500 mt-1">{viewProduct.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><p className="label-text">SKU</p><p className="font-mono text-ink-800 dark:text-paper-100">{viewProduct.sku}</p></div>
              <div><p className="label-text">Category</p><p className="text-ink-800 dark:text-paper-100">{viewProduct.category}</p></div>
              <div><p className="label-text">Price</p><p className="font-mono text-ink-800 dark:text-paper-100">₹{viewProduct.price.toLocaleString('en-IN')}</p></div>
              <div><p className="label-text">Stock</p><p className="text-ink-800 dark:text-paper-100">{viewProduct.stock} units</p></div>
            </div>
            <div className="flex gap-2">
              <StatusBadge status={viewProduct.status} />
              <StatusBadge status={getStockStatus(viewProduct.stock, viewProduct.minStock)} dot />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
