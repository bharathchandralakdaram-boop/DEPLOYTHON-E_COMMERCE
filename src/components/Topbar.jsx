import { useState } from 'react'
import { Menu, Search, Bell } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import NotificationPanel from './NotificationPanel'
import { useStore } from '../context/StoreContext'

export default function Topbar({ title, onMenuClick }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const { unreadCount } = useStore()

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between gap-3 px-4 sm:px-6 border-b border-ink-100 dark:border-ink-700/60 bg-paper-50/90 dark:bg-ink-950/90 backdrop-blur-md">
      <div className="flex items-center gap-3 min-w-0">
        <button
          className="lg:hidden text-ink-500 hover:text-ink-800 dark:hover:text-paper-100 shrink-0"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        <h1 className="font-display font-semibold text-lg sm:text-xl text-ink-900 dark:text-paper-50 truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="hidden md:flex items-center gap-2 bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 w-56 lg:w-72">
          <Search size={16} className="text-ink-400 shrink-0" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none text-sm text-ink-800 dark:text-paper-100 placeholder:text-ink-400 w-full"
          />
        </div>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((o) => !o)}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-lg flex items-center justify-center text-ink-500 hover:bg-ink-50 dark:hover:bg-ink-800 hover:text-ink-800 dark:hover:text-paper-100 transition-colors"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-gold-500 ring-2 ring-paper-50 dark:ring-ink-950" />
            )}
          </button>
          <NotificationPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
        </div>

        <ThemeToggle />

        <img
          src="https://api.dicebear.com/7.x/notionists/svg?seed=admin-ledger"
          alt="Admin avatar"
          className="w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 shrink-0"
        />
      </div>
    </header>
  )
}
