function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function buildSeries(count, base, variance, seed, growth = 0) {
  const rnd = seededRandom(seed)
  const out = []
  let value = base
  for (let i = 0; i < count; i++) {
    value = value * (1 + growth) + (rnd() - 0.45) * variance
    out.push(Math.max(Math.round(value), Math.round(base * 0.35)))
  }
  return out
}

function labelsFor(range) {
  const today = new Date('2026-08-13')
  if (range === '7d') {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today); d.setDate(d.getDate() - (6 - i))
      return d.toLocaleDateString('en-IN', { weekday: 'short' })
    })
  }
  if (range === '30d') {
    return Array.from({ length: 30 }, (_, i) => {
      const d = new Date(today); d.setDate(d.getDate() - (29 - i))
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
    })
  }
  if (range === '3m') {
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(today); d.setDate(d.getDate() - (11 - i) * 7)
      return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
    })
  }
  return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
}

const RANGE_CONFIG = {
  '7d': { count: 7, base: 42000, variance: 9000, orderBase: 42, orderVar: 12, seed: 11 },
  '30d': { count: 30, base: 38000, variance: 11000, orderBase: 38, orderVar: 14, seed: 23 },
  '3m': { count: 12, base: 260000, variance: 45000, orderBase: 260, orderVar: 60, seed: 37 },
  '1y': { count: 12, base: 950000, variance: 160000, orderBase: 950, orderVar: 180, seed: 51, growth: 0.02 },
}

export function getRevenueSeries(range) {
  const cfg = RANGE_CONFIG[range] || RANGE_CONFIG['30d']
  const labels = labelsFor(range)
  const revenue = buildSeries(cfg.count, cfg.base, cfg.variance, cfg.seed, cfg.growth || 0)
  const orders = buildSeries(cfg.count, cfg.orderBase, cfg.orderVar, cfg.seed + 100, cfg.growth || 0)
  return labels.map((label, i) => ({ label, revenue: revenue[i], orders: orders[i] }))
}

export const salesByCategory = [
  { name: 'Electronics', value: 412500, color: '#D9A441' },
  { name: 'Fashion', value: 318200, color: '#5B8CB8' },
  { name: 'Home', value: 214600, color: '#7EB89A' },
  { name: 'Beauty', value: 156300, color: '#C97B84' },
  { name: 'Sports', value: 128900, color: '#9C87C9' },
  { name: 'Other', value: 54000, color: '#8A93A6' },
]

export const topProducts = [
  { name: 'Wireless Over-Ear Headphones', unitsSold: 342, revenue: 1709658 },
  { name: 'Smart Fitness Watch', unitsSold: 298, revenue: 1042702 },
  { name: "Women's Leather Handbag", unitsSold: 187, revenue: 616913 },
  { name: 'Stainless Steel Cookware Set', unitsSold: 121, revenue: 592779 },
  { name: 'Running Sneakers', unitsSold: 209, revenue: 584991 },
]

export const customerGrowth = [
  { month: 'Mar', customers: 6820 },
  { month: 'Apr', customers: 7145 },
  { month: 'May', customers: 7602 },
  { month: 'Jun', customers: 7981 },
  { month: 'Jul', customers: 8264 },
  { month: 'Aug', customers: 8492 },
]

export const DATE_RANGES = [
  { key: 'today', label: 'Today' },
  { key: '7d', label: '7 Days' },
  { key: '30d', label: '30 Days' },
  { key: '3m', label: '3 Months' },
  { key: '1y', label: '1 Year' },
]
