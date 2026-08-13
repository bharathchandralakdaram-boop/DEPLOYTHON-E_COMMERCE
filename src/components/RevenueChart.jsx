import { useMemo, useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { getRevenueSeries, DATE_RANGES } from '../data/analytics'
import { useTheme } from '../context/ThemeContext'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="card px-3 py-2 text-xs">
      <p className="font-medium text-ink-500 mb-1">{label}</p>
      <p className="font-mono text-ink-900 dark:text-paper-50">Revenue: ₹{payload[0].value.toLocaleString('en-IN')}</p>
      <p className="font-mono text-ink-500">Orders: {payload[1]?.value}</p>
    </div>
  )
}

export default function RevenueChart() {
  const [range, setRange] = useState('30d')
  const { theme } = useTheme()
  const data = useMemo(() => getRevenueSeries(range), [range])
  const gridColor = theme === 'dark' ? '#232936' : '#E8E5DC'
  const axisColor = theme === 'dark' ? '#454E63' : '#9AA0A6'

  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display font-semibold text-base text-ink-900 dark:text-paper-50">Revenue Analytics</h3>
          <p className="text-xs text-ink-500 mt-0.5">Revenue and order volume over time</p>
        </div>
        <div className="flex items-center gap-1 bg-ink-50 dark:bg-ink-800 rounded-lg p-1">
          {DATE_RANGES.filter((r) => r.key !== 'today').map((r) => (
            <button
              key={r.key}
              onClick={() => setRange(r.key)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                range === r.key
                  ? 'bg-white dark:bg-ink-700 text-ink-900 dark:text-paper-50 shadow-sm'
                  : 'text-ink-500 hover:text-ink-800 dark:hover:text-paper-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <div className="h-72 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D9A441" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#D9A441" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ordFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5B8CB8" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#5B8CB8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 5" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: axisColor }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
              interval="preserveStartEnd"
              minTickGap={24}
            />
            <YAxis
              tick={{ fontSize: 11, fill: axisColor }}
              axisLine={false}
              tickLine={false}
              width={44}
              tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#D9A441', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Area type="monotone" dataKey="revenue" stroke="#D9A441" strokeWidth={2.5} fill="url(#revFill)" isAnimationActive animationDuration={500} />
            <Area type="monotone" dataKey="orders" stroke="#5B8CB8" strokeWidth={2} fill="url(#ordFill)" isAnimationActive animationDuration={500} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex items-center gap-4 mt-2 text-xs text-ink-500">
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-gold-500" /> Revenue</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Orders</span>
      </div>
    </div>
  )
}
