import { useMemo, useState } from 'react'
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { IndianRupee, ShoppingBag, TrendingUp, Users } from 'lucide-react'
import { getRevenueSeries, salesByCategory, topProducts, customerGrowth, DATE_RANGES } from '../data/analytics'
import { useTheme } from '../context/ThemeContext'

function MiniStat({ icon: Icon, label, value, sub }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="label-text">{label}</p>
        <div className="w-8 h-8 rounded-lg bg-gold-500/10 text-gold-600 dark:text-gold-400 flex items-center justify-center">
          <Icon size={15} />
        </div>
      </div>
      <p className="font-display font-semibold text-xl text-ink-900 dark:text-paper-50 tabular-nums">{value}</p>
      <p className="text-xs text-ink-500 mt-1">{sub}</p>
    </div>
  )
}

export default function Analytics() {
  const [range, setRange] = useState('30d')
  const { theme } = useTheme()
  const data = useMemo(() => getRevenueSeries(range), [range])
  const gridColor = theme === 'dark' ? '#232936' : '#E8E5DC'
  const axisColor = theme === 'dark' ? '#454E63' : '#9AA0A6'

  const totalRevenue = data.reduce((s, d) => s + d.revenue, 0)
  const totalOrders = data.reduce((s, d) => s + d.orders, 0)
  const aov = totalOrders ? Math.round(totalRevenue / totalOrders) : 0

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display font-semibold text-2xl text-ink-900 dark:text-paper-50">Analytics</h2>
          <p className="text-sm text-ink-500 mt-1">Deep dive into store performance</p>
        </div>
        <div className="flex items-center gap-1 bg-ink-50 dark:bg-ink-800 rounded-lg p-1">
          {DATE_RANGES.map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                range === r.key ? 'bg-white dark:bg-ink-700 text-ink-900 dark:text-paper-50 shadow-sm' : 'text-ink-500 hover:text-ink-800 dark:hover:text-paper-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniStat icon={IndianRupee} label="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} sub={`Over selected period`} />
        <MiniStat icon={ShoppingBag} label="Total Orders" value={totalOrders.toLocaleString('en-IN')} sub="Over selected period" />
        <MiniStat icon={TrendingUp} label="Avg. Order Value" value={`₹${aov.toLocaleString('en-IN')}`} sub="Per completed order" />
        <MiniStat icon={Users} label="Customer Growth" value="+8.9%" sub="Vs previous period" />
      </div>

      <div className="card p-5">
        <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50 mb-4">Revenue Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D9A441" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#D9A441" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={gridColor} strokeDasharray="3 5" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} minTickGap={24} />
              <YAxis tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} width={44} tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)} />
              <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: theme === 'dark' ? '#10141C' : '#fff', border: 'none', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#D9A441" strokeWidth={2.5} fill="url(#a1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50 mb-4">Orders Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} minTickGap={24} />
                <YAxis tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} width={32} />
                <Tooltip contentStyle={{ background: theme === 'dark' ? '#10141C' : '#fff', border: 'none', borderRadius: 8, fontSize: 12 }} />
                <Line type="monotone" dataKey="orders" stroke="#5B8CB8" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50 mb-4">Sales by Category</h3>
          <div className="h-64 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={salesByCategory} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {salesByCategory.map((entry, i) => <Cell key={i} fill={entry.color} stroke="none" />)}
                </Pie>
                <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: theme === 'dark' ? '#10141C' : '#fff', border: 'none', borderRadius: 8, fontSize: 12 }} />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50 mb-4">Top Products</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProducts} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 5" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: axisColor }} axisLine={false} tickLine={false} width={130} />
                <Tooltip formatter={(v) => `₹${v.toLocaleString('en-IN')}`} contentStyle={{ background: theme === 'dark' ? '#10141C' : '#fff', border: 'none', borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="revenue" fill="#D9A441" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50 mb-4">Customer Growth</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerGrowth} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 5" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: axisColor }} axisLine={{ stroke: gridColor }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: axisColor }} axisLine={false} tickLine={false} width={40} />
                <Tooltip contentStyle={{ background: theme === 'dark' ? '#10141C' : '#fff', border: 'none', borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="customers" fill="#7EB89A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
