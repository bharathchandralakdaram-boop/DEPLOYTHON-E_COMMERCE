import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialProducts, getStockStatus } from '../data/products'
import { initialOrders } from '../data/orders'
import { initialCustomers } from '../data/customers'

const StoreContext = createContext(null)

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

let productSeq = 1016

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => loadFromStorage('ledger:products', initialProducts))
  const [orders, setOrders] = useState(() => loadFromStorage('ledger:orders', initialOrders))
  const [customers] = useState(() => loadFromStorage('ledger:customers', initialCustomers))
  const [notifications, setNotifications] = useState(() => loadFromStorage('ledger:notifications', [
    { id: 1, type: 'order', title: 'New order received', body: 'ORD-58248 from Ishita Verma · ₹3,299', time: '10 min ago', read: false },
    { id: 2, type: 'stock', title: 'Low stock alert', body: 'Wireless Over-Ear Headphones — only 5 units left', time: '1 hr ago', read: false },
    { id: 3, type: 'product', title: 'Product updated', body: 'Smart Fitness Watch price changed', time: '3 hr ago', read: false },
    { id: 4, type: 'order', title: 'Order delivered', body: 'ORD-58245 delivered to Aarav Sharma', time: 'Yesterday', read: true },
  ]))

  useEffect(() => { localStorage.setItem('ledger:products', JSON.stringify(products)) }, [products])
  useEffect(() => { localStorage.setItem('ledger:orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { localStorage.setItem('ledger:notifications', JSON.stringify(notifications)) }, [notifications])

  const addProduct = (product) => {
    productSeq += 1
    const newProduct = {
      ...product,
      id: `PRD-${productSeq}`,
      dateAdded: new Date().toISOString().slice(0, 10),
    }
    setProducts((prev) => [newProduct, ...prev])
    return newProduct
  }

  const updateProduct = (id, updates) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
  }

  const lowStockAlerts = useMemo(() => {
    return products
      .filter((p) => getStockStatus(p.stock, p.minStock) !== 'In Stock' && p.status !== 'Archived')
      .map((p) => ({ ...p, stockStatus: getStockStatus(p.stock, p.minStock) }))
  }, [products])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))

  const value = {
    products, addProduct, updateProduct, deleteProduct,
    orders, updateOrderStatus,
    customers,
    notifications, unreadCount, markAllRead,
    lowStockAlerts,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
