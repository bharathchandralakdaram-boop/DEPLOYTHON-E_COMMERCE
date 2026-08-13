# Ledger — E-Commerce Admin & Analytics Dashboard

A premium, fully-functional frontend-only e-commerce admin dashboard built with React, Vite, Tailwind CSS, Recharts, and Lucide icons.

## Features
- Dashboard with KPI cards, interactive revenue/orders chart (7d/30d/3m/1y), recent orders, low-stock alerts
- Products: search, filter (category/stock/status), sort, add/edit/delete with validation, CSV export
- Inventory: auto-computed stock status (In Stock / Low Stock / Out of Stock), alerts panel
- Orders: search, filter, sort, inline status updates (Pending → Processing → Shipped → Delivered, or Cancelled), CSV export
- Customers: search, filter, sort, CSV export
- Analytics: area/line/bar/donut charts, date range filtering, top products, category breakdown, customer growth
- Dark/light theme toggle with localStorage persistence
- Notification center with unread indicator
- Fully responsive (320px → 1440px+), mobile sidebar drawer, no horizontal overflow
- All data persisted to localStorage so changes survive a refresh

## Tech stack
React 19 · Vite · Tailwind CSS 3 · React Router · Recharts · Lucide React

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Deployment

The `dist/` folder produced by `npm run build` is a static site — deploy it to any static host:

- **Vercel**: import the repo, framework preset "Vite", no config needed
- **Netlify**: build command `npm run build`, publish directory `dist`
- **Cloudflare Pages**: build command `npm run build`, output directory `dist`
- **GitHub Pages**: run `npm run build`, push the `dist/` folder to a `gh-pages` branch (or use an action)

No backend, database, or environment variables are required — this is a frontend-only demo with local state and localStorage.

## Notes
- All data (products, orders, customers, analytics) is demo data defined in `src/data/`. Edit those files to change the seed data.
- Product/order changes are saved to `localStorage`. Use **Settings → Reset All Data** to clear local changes.
