import { useEffect, useState } from 'react'
import Modal from './Modal'
import { CATEGORIES, PRODUCT_STATUSES } from '../data/products'

const EMPTY = {
  name: '', description: '', category: 'Electronics', sku: '',
  price: '', stock: '', minStock: '', status: 'Active', image: '',
}

export default function ProductModal({ open, onClose, onSubmit, product }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) {
      setForm(product ? { ...product } : EMPTY)
      setErrors({})
    }
  }, [open, product])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Product name is required'
    if (!form.sku.trim()) errs.sku = 'SKU is required'
    if (!form.price || Number(form.price) <= 0) errs.price = 'Enter a valid price'
    if (form.stock === '' || Number(form.stock) < 0) errs.stock = 'Enter a valid stock quantity'
    if (form.minStock === '' || Number(form.minStock) < 0) errs.minStock = 'Enter a valid minimum stock'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      minStock: Number(form.minStock),
      image: form.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    })
  }

  return (
    <Modal open={open} onClose={onClose} title={product ? 'Edit Product' : 'Add Product'} maxWidth="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label-text block mb-1.5">Product Name</label>
          <input className="input-field" value={form.name} onChange={set('name')} placeholder="e.g. Wireless Headphones" />
          {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="label-text block mb-1.5">Description</label>
          <textarea className="input-field resize-none" rows={3} value={form.description} onChange={set('description')} placeholder="Short product description" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label-text block mb-1.5">Category</label>
            <select className="input-field" value={form.category} onChange={set('category')}>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label-text block mb-1.5">SKU</label>
            <input className="input-field" value={form.sku} onChange={set('sku')} placeholder="e.g. ELEC-HP-001" />
            {errors.sku && <p className="text-xs text-rose-500 mt-1">{errors.sku}</p>}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="label-text block mb-1.5">Price (₹)</label>
            <input type="number" className="input-field" value={form.price} onChange={set('price')} placeholder="0" />
            {errors.price && <p className="text-xs text-rose-500 mt-1">{errors.price}</p>}
          </div>
          <div>
            <label className="label-text block mb-1.5">Stock</label>
            <input type="number" className="input-field" value={form.stock} onChange={set('stock')} placeholder="0" />
            {errors.stock && <p className="text-xs text-rose-500 mt-1">{errors.stock}</p>}
          </div>
          <div>
            <label className="label-text block mb-1.5">Min. Stock</label>
            <input type="number" className="input-field" value={form.minStock} onChange={set('minStock')} placeholder="0" />
            {errors.minStock && <p className="text-xs text-rose-500 mt-1">{errors.minStock}</p>}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label-text block mb-1.5">Status</label>
            <select className="input-field" value={form.status} onChange={set('status')}>
              {PRODUCT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label-text block mb-1.5">Image URL</label>
            <input className="input-field" value={form.image} onChange={set('image')} placeholder="https://..." />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" className="btn-secondary flex-1 justify-center" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary flex-1 justify-center">{product ? 'Save Changes' : 'Add Product'}</button>
        </div>
      </form>
    </Modal>
  )
}
