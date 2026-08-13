export const CATEGORIES = ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Other']
export const PRODUCT_STATUSES = ['Active', 'Draft', 'Archived']

export const initialProducts = [
  { id: 'PRD-1001', name: 'Wireless Over-Ear Headphones', description: 'Noise-cancelling wireless headphones with 40hr battery life.', category: 'Electronics', sku: 'ELEC-HP-001', price: 4999, stock: 5, minStock: 10, status: 'Active', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', dateAdded: '2026-05-12' },
  { id: 'PRD-1002', name: 'Smart Fitness Watch', description: 'Track heart rate, sleep and workouts with a 10-day battery.', category: 'Electronics', sku: 'ELEC-SW-002', price: 3499, stock: 42, minStock: 15, status: 'Active', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', dateAdded: '2026-04-02' },
  { id: 'PRD-1003', name: 'Portable Bluetooth Speaker', description: 'Compact speaker with deep bass and IPX7 waterproofing.', category: 'Electronics', sku: 'ELEC-SP-003', price: 1899, stock: 0, minStock: 12, status: 'Active', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', dateAdded: '2026-03-18' },
  { id: 'PRD-1004', name: 'Men\'s Slim Fit Cotton Shirt', description: 'Breathable cotton shirt, tailored slim fit.', category: 'Fashion', sku: 'FASH-SH-004', price: 1299, stock: 128, minStock: 20, status: 'Active', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', dateAdded: '2026-06-01' },
  { id: 'PRD-1005', name: 'Women\'s Leather Handbag', description: 'Genuine leather handbag with adjustable strap.', category: 'Fashion', sku: 'FASH-BG-005', price: 3299, stock: 34, minStock: 10, status: 'Active', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', dateAdded: '2026-05-22' },
  { id: 'PRD-1006', name: 'Running Sneakers', description: 'Lightweight cushioned sneakers built for daily runs.', category: 'Sports', sku: 'SPRT-SN-006', price: 2799, stock: 8, minStock: 15, status: 'Active', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', dateAdded: '2026-02-14' },
  { id: 'PRD-1007', name: 'Yoga Mat Premium', description: 'Non-slip 6mm eco-friendly yoga mat.', category: 'Sports', sku: 'SPRT-YM-007', price: 899, stock: 76, minStock: 20, status: 'Active', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', dateAdded: '2026-01-30' },
  { id: 'PRD-1008', name: 'Ceramic Dinner Set (16pc)', description: 'Elegant 16-piece ceramic dinnerware set, dishwasher safe.', category: 'Home', sku: 'HOME-DS-008', price: 2499, stock: 19, minStock: 10, status: 'Active', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400', dateAdded: '2026-04-19' },
  { id: 'PRD-1009', name: 'Scented Soy Candle Set', description: 'Set of 3 hand-poured soy candles, lavender & vanilla.', category: 'Home', sku: 'HOME-CN-009', price: 799, stock: 3, minStock: 12, status: 'Active', image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=400', dateAdded: '2026-06-08' },
  { id: 'PRD-1010', name: 'Vitamin C Face Serum', description: 'Brightening serum with 20% vitamin C and hyaluronic acid.', category: 'Beauty', sku: 'BEAU-FS-010', price: 649, stock: 95, minStock: 25, status: 'Active', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400', dateAdded: '2026-05-05' },
  { id: 'PRD-1011', name: 'Matte Lipstick Set', description: 'Long-lasting matte lipstick, set of 4 shades.', category: 'Beauty', sku: 'BEAU-LP-011', price: 999, stock: 0, minStock: 15, status: 'Active', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400', dateAdded: '2026-03-27' },
  { id: 'PRD-1012', name: 'Mechanical Keyboard', description: 'Hot-swappable mechanical keyboard with RGB backlight.', category: 'Electronics', sku: 'ELEC-KB-012', price: 5499, stock: 27, minStock: 10, status: 'Draft', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', dateAdded: '2026-06-20' },
  { id: 'PRD-1013', name: 'Denim Jacket', description: 'Classic washed denim jacket, unisex fit.', category: 'Fashion', sku: 'FASH-JK-013', price: 2199, stock: 61, minStock: 15, status: 'Active', image: 'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?w=400', dateAdded: '2026-02-08' },
  { id: 'PRD-1014', name: 'Stainless Steel Cookware Set', description: '5-piece tri-ply cookware set, induction compatible.', category: 'Home', sku: 'HOME-CK-014', price: 4899, stock: 14, minStock: 8, status: 'Active', image: 'https://images.unsplash.com/photo-1584990347449-a2d4c93d5c9d?w=400', dateAdded: '2026-01-11' },
  { id: 'PRD-1015', name: 'Resistance Bands Set', description: '5 levels of resistance for full-body training.', category: 'Sports', sku: 'SPRT-RB-015', price: 599, stock: 4, minStock: 20, status: 'Archived', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400', dateAdded: '2025-12-19' },
]

export function getStockStatus(stock, minStock) {
  if (stock <= 0) return 'Out of Stock'
  if (stock <= minStock) return 'Low Stock'
  return 'In Stock'
}
