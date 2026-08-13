import { IndianRupee, ShoppingBag, Users, Package } from 'lucide-react'
import StatCard from '../components/StatCard'
import RevenueChart from '../components/RevenueChart'
import RecentOrdersTable from '../components/RecentOrdersTable'
import InventoryAlert from '../components/InventoryAlert'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Good morning, Admin 👋</h2>
        <p className="text-sm text-ink-500 mt-1">Here's what's happening with your store today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={IndianRupee} label="Revenue" value="₹12,84,500" change={12.4} prevLabel="vs last month" accent="gold" />
        <StatCard icon={ShoppingBag} label="Orders" value="1,248" change={8.1} prevLabel="vs last month" accent="sky" />
        <StatCard icon={Users} label="Customers" value="8,492" change={5.6} prevLabel="vs last month" accent="emerald" />
        <StatCard icon={Package} label="Products" value="356" change={-2.3} prevLabel="vs last month" accent="violet" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <InventoryAlert limit={5} />
      </div>

      <RecentOrdersTable />
    </div>
  )
}
