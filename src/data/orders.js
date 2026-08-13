export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
export const ORDER_STATUS_FLOW = ['Pending', 'Processing', 'Shipped', 'Delivered']
export const PAYMENT_METHODS = ['UPI', 'Card', 'Net Banking', 'COD']

export const initialOrders = [
  { id: 'ORD-58231', customer: 'Aarav Sharma', product: 'Smart Fitness Watch', items: 1, date: '2026-08-11', amount: 3499, payment: 'UPI', status: 'Delivered' },
  { id: 'ORD-58232', customer: 'Priya Menon', product: 'Ceramic Dinner Set (16pc)', items: 1, date: '2026-08-11', amount: 2499, payment: 'Card', status: 'Shipped' },
  { id: 'ORD-58233', customer: 'Rohan Kapoor', product: "Men's Slim Fit Cotton Shirt x2", items: 2, date: '2026-08-10', amount: 2598, payment: 'COD', status: 'Processing' },
  { id: 'ORD-58234', customer: 'Ishita Verma', product: 'Vitamin C Face Serum', items: 1, date: '2026-08-10', amount: 649, payment: 'UPI', status: 'Pending' },
  { id: 'ORD-58235', customer: 'Vikram Nair', product: 'Wireless Over-Ear Headphones', items: 1, date: '2026-08-09', amount: 4999, payment: 'Net Banking', status: 'Delivered' },
  { id: 'ORD-58236', customer: 'Ananya Iyer', product: 'Running Sneakers', items: 1, date: '2026-08-09', amount: 2799, payment: 'Card', status: 'Cancelled' },
  { id: 'ORD-58237', customer: 'Karan Malhotra', product: "Women's Leather Handbag", items: 1, date: '2026-08-08', amount: 3299, payment: 'UPI', status: 'Delivered' },
  { id: 'ORD-58238', customer: 'Sneha Reddy', product: 'Yoga Mat Premium, Resistance Bands Set', items: 2, date: '2026-08-08', amount: 1498, payment: 'COD', status: 'Shipped' },
  { id: 'ORD-58239', customer: 'Aditya Joshi', product: 'Mechanical Keyboard', items: 1, date: '2026-08-07', amount: 5499, payment: 'Card', status: 'Processing' },
  { id: 'ORD-58240', customer: 'Meera Pillai', product: 'Scented Soy Candle Set', items: 1, date: '2026-08-07', amount: 799, payment: 'UPI', status: 'Delivered' },
  { id: 'ORD-58241', customer: 'Arjun Desai', product: 'Denim Jacket', items: 1, date: '2026-08-06', amount: 2199, payment: 'Net Banking', status: 'Pending' },
  { id: 'ORD-58242', customer: 'Kavya Rao', product: 'Matte Lipstick Set', items: 1, date: '2026-08-06', amount: 999, payment: 'UPI', status: 'Cancelled' },
  { id: 'ORD-58243', customer: 'Nikhil Gupta', product: 'Stainless Steel Cookware Set', items: 1, date: '2026-08-05', amount: 4899, payment: 'Card', status: 'Delivered' },
  { id: 'ORD-58244', customer: 'Diya Chatterjee', product: 'Portable Bluetooth Speaker', items: 1, date: '2026-08-05', amount: 1899, payment: 'COD', status: 'Shipped' },
  { id: 'ORD-58245', customer: 'Aarav Sharma', product: "Men's Slim Fit Cotton Shirt", items: 1, date: '2026-08-04', amount: 1299, payment: 'UPI', status: 'Delivered' },
  { id: 'ORD-58246', customer: 'Priya Menon', product: 'Smart Fitness Watch', items: 1, date: '2026-08-04', amount: 3499, payment: 'Card', status: 'Delivered' },
  { id: 'ORD-58247', customer: 'Rohan Kapoor', product: 'Running Sneakers', items: 1, date: '2026-08-03', amount: 2799, payment: 'UPI', status: 'Processing' },
  { id: 'ORD-58248', customer: 'Ishita Verma', product: "Women's Leather Handbag", items: 1, date: '2026-08-03', amount: 3299, payment: 'Net Banking', status: 'Pending' },
]
