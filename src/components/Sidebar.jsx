import { NavLink } from 'react-router-dom'
import {
  LayoutGrid, Package, Boxes, ShoppingCart, Users, BarChart3, Settings,
  ChevronsLeft, ChevronsRight, X, ScrollText,
} from 'lucide-react'

const MAIN_LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/inventory', label: 'Inventory', icon: Boxes },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
]

const SYSTEM_LINKS = [
  { to: '/settings', label: 'Settings', icon: Settings },
]

function NavItem({ link, collapsed, onClick }) {
  const Icon = link.icon
  return (
    <NavLink
      to={link.to}
      end={link.end}
      onClick={onClick}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
        ${isActive
          ? 'bg-gold-500/10 text-gold-600 dark:text-gold-400'
          : 'text-ink-500 dark:text-ink-500 hover:bg-ink-50 dark:hover:bg-ink-800 hover:text-ink-800 dark:hover:text-paper-100'}`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gold-500" />}
          <Icon size={18} strokeWidth={2} className="shrink-0" />
          {!collapsed && <span className="truncate">{link.label}</span>}
        </>
      )}
    </NavLink>
  )
}

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 z-50 lg:z-0 h-screen shrink-0 flex flex-col
        bg-white dark:bg-ink-900 border-r border-ink-100 dark:border-ink-700/60
        transition-all duration-300 ease-out
        ${collapsed ? 'lg:w-[76px]' : 'lg:w-64'}
        w-72 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-ink-100 dark:border-ink-700/60 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center shrink-0">
              <ScrollText size={17} className="text-ink-950" strokeWidth={2.5} />
            </div>
            {!collapsed && (
              <span className="font-display font-semibold text-lg tracking-tight text-ink-900 dark:text-paper-50 truncate">
                Ledger
              </span>
            )}
          </div>
          <button
            className="lg:hidden text-ink-400 hover:text-ink-700 dark:hover:text-paper-200"
            onClick={() => setMobileOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          <div>
            {!collapsed && <p className="label-text px-3 mb-2">Main</p>}
            <div className="space-y-1">
              {MAIN_LINKS.map((link) => (
                <NavItem key={link.to} link={link} collapsed={collapsed} onClick={() => setMobileOpen(false)} />
              ))}
            </div>
          </div>
          <div>
            {!collapsed && <p className="label-text px-3 mb-2">System</p>}
            <div className="space-y-1">
              {SYSTEM_LINKS.map((link) => (
                <NavItem key={link.to} link={link} collapsed={collapsed} onClick={() => setMobileOpen(false)} />
              ))}
            </div>
          </div>
        </nav>

        <div className="border-t border-ink-100 dark:border-ink-700/60 p-3 shrink-0">
          <div className={`flex items-center gap-2.5 rounded-lg px-2 py-2 ${collapsed ? 'justify-center' : ''}`}>
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?seed=admin-ledger"
              alt="Admin avatar"
              className="w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 shrink-0"
            />
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink-800 dark:text-paper-100 truncate">Admin User</p>
                <p className="text-xs text-ink-500 truncate">store-owner@ledger.app</p>
              </div>
            )}
          </div>
          <button
            className="hidden lg:flex items-center gap-2 w-full mt-2 rounded-lg px-3 py-2 text-xs font-medium text-ink-500 hover:bg-ink-50 dark:hover:bg-ink-800 hover:text-ink-800 dark:hover:text-paper-100 transition-colors"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronsRight size={16} /> : <><ChevronsLeft size={16} /> Collapse</>}
          </button>
        </div>
      </aside>
    </>
  )
}
