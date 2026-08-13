import { useState } from 'react'
import { Store, Bell, Palette, Trash2 } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useToast } from '../context/ToastContext'

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { showToast } = useToast()
  const [storeName, setStoreName] = useState('Ledger Store')
  const [email, setEmail] = useState('store-owner@ledger.app')
  const [emailNotifs, setEmailNotifs] = useState(true)
  const [orderNotifs, setOrderNotifs] = useState(true)
  const [stockNotifs, setStockNotifs] = useState(false)

  const saveProfile = (e) => {
    e.preventDefault()
    showToast('Store profile saved')
  }

  const resetData = () => {
    localStorage.removeItem('ledger:products')
    localStorage.removeItem('ledger:orders')
    localStorage.removeItem('ledger:notifications')
    showToast('Demo data reset — refresh to see defaults', 'info')
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Settings</h2>
        <p className="text-sm text-ink-500 mt-1">Manage your store preferences</p>
      </div>

      <form onSubmit={saveProfile} className="card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Store size={17} className="text-gold-600 dark:text-gold-400" />
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Store Profile</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text block mb-1.5">Store Name</label>
            <input className="input-field" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
          </div>
          <div>
            <label className="label-text block mb-1.5">Contact Email</label>
            <input className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        <button type="submit" className="btn-primary">Save Changes</button>
      </form>

      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Palette size={17} className="text-gold-600 dark:text-gold-400" />
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Appearance</h3>
        </div>
        <div className="flex gap-3">
          {['light', 'dark'].map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`flex-1 rounded-lg border px-4 py-3 text-sm font-medium capitalize transition-colors ${
                theme === t ? 'border-gold-500 bg-gold-500/10 text-gold-600 dark:text-gold-400' : 'border-ink-200 dark:border-ink-700 text-ink-500 hover:bg-ink-50 dark:hover:bg-ink-800'
              }`}
            >
              {t} mode
            </button>
          ))}
        </div>
      </div>

      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Bell size={17} className="text-gold-600 dark:text-gold-400" />
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Notifications</h3>
        </div>
        {[
          { label: 'Email notifications', desc: 'Receive weekly summaries by email', val: emailNotifs, set: setEmailNotifs },
          { label: 'New order alerts', desc: 'Get notified when a new order comes in', val: orderNotifs, set: setOrderNotifs },
          { label: 'Low stock alerts', desc: 'Get notified when inventory runs low', val: stockNotifs, set: setStockNotifs },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between ledger-rule last:border-0 pb-3 last:pb-0">
            <div>
              <p className="text-sm font-medium text-ink-800 dark:text-paper-100">{item.label}</p>
              <p className="text-xs text-ink-500">{item.desc}</p>
            </div>
            <button
              onClick={() => item.set(!item.val)}
              className={`w-11 h-6 rounded-full relative transition-colors shrink-0 ${item.val ? 'bg-gold-500' : 'bg-ink-200 dark:bg-ink-700'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${item.val ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
            </button>
          </div>
        ))}
      </div>

      <div className="card p-5 space-y-3 border-rose-200 dark:border-rose-900/40">
        <div className="flex items-center gap-2 mb-1">
          <Trash2 size={17} className="text-rose-500" />
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Reset Demo Data</h3>
        </div>
        <p className="text-sm text-ink-500">Clear locally stored changes and restore the original demo dataset.</p>
        <button onClick={resetData} className="btn-danger">Reset All Data</button>
      </div>
    </div>
  )
}
