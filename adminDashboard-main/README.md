# DashStack Frontend

React 19 admin dashboard with 16+ pages, Material UI, and offline-first data fetching.

## Quick Start

```bash
npm install
npm start
```

Frontend runs at **http://localhost:3002** (or next available port if 3000 is taken by the backend).

## Key Features

- **Offline-first**: All pages work without the backend using dummy fallback data. When the backend connects, real data loads automatically.
- **Centralized API layer**: All backend calls go through `src/api/apiService.js` — no hardcoded URLs in components.
- **Collapsible sidebar**: Click the hamburger icon to toggle the sidebar open/closed with smooth animation.
- **Full CRUD**: Team, Contact, Invoice, and Todo pages support add, delete, and status updates persisted to MongoDB.

## Pages

| Route | Page | Features |
|-------|------|----------|
| `/dashboard` | Dashboard | KPI cards, sales chart, recent deals |
| `/product` | Products | Product grid, favorite toggle |
| `/productlist` | Product Stock | Table with pagination, add product with image upload |
| `/orderlist` | Order List | Filterable order table with virtualized rows |
| `/inbox` | Inbox | Live Gmail inbox via React Query (polls every 3s) |
| `/favorite` | Favorites | Grid of favorited products |
| `/pricing` | Pricing | 3-tier pricing with monthly/yearly toggle |
| `/calendar` | Calendar | Monthly calendar with events |
| `/todo` | To-Do | Add/check/delete tasks with priority, persisted to DB |
| `/contact` | Contacts | Contact cards with add modal, search, delete |
| `/invoice` | Invoices | Create invoices with line items, status management, view detail |
| `/uielements` | UI Elements | Buttons, badges, progress, alerts showcase |
| `/team` | Team | Team member cards with add modal, dept summary |
| `/table` | Table | Sortable, searchable, paginated table with CSV export |
| `/settings` | Settings | Profile, notifications, password form |
| `/logout` | Logout | Auto-redirect after 3 seconds |

## Offline Mode

When the backend is not running, every page still renders with dummy data:

- Dashboard shows sample KPI numbers and chart
- Products, Favorites show local asset images
- Orders, Inbox, Team, Contacts, Invoices, Todos all display sample data
- Add/delete/toggle actions work locally (not persisted without backend)

When the backend connects, all data switches to live MongoDB data automatically.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| React Router v7 | Client-side routing |
| Material UI (MUI) v7 | Component library |
| TanStack React Query | Data fetching (Inbox) |
| Recharts | Charts |
| Axios | HTTP client |
| Framer Motion | Animations |

## Folder Structure

```
adminDashboard-main/
├── public/
│   ├── index.html                 # Title: DashStack App
│   ├── dashstack-favicon.svg      # Custom favicon
│   └── manifest.json
├── src/
│   ├── App.js                     # Layout + routes + sidebar toggle state
│   ├── index.js                   # ReactDOM entry
│   ├── api/
│   │   ├── apiService.js          # Centralized API calls with fallback
│   │   └── dummyData.js           # Offline fallback data for all endpoints
│   ├── Assets/                    # Images and SVG icons
│   ├── Styles/                    # CSS files
│   ├── component/
│   │   ├── Navbar.jsx             # Top bar with hamburger toggle
│   │   ├── Sidebar.jsx            # Collapsible navigation sidebar
│   │   ├── DashboardCard.jsx
│   │   ├── SalesChart.jsx
│   │   ├── SampleGraph.jsx
│   │   ├── Tableset.jsx
│   │   ├── Filter.jsx
│   │   ├── InboxBar.jsx
│   │   ├── Messagebox.jsx
│   │   ├── Messagefilter.jsx
│   │   └── Messagetableset.jsx
│   └── pages/                     # One component per route
│       ├── Dashboard.jsx
│       ├── Product.jsx
│       ├── Productlist.jsx
│       ├── Orderlist.jsx
│       ├── Inbox.jsx
│       ├── Favorites.jsx
│       ├── Pricing.jsx
│       ├── Calendar.jsx
│       ├── Todo.jsx
│       ├── Contact.jsx
│       ├── Invoice.jsx
│       ├── UIElements.jsx
│       ├── Team.jsx
│       ├── Table.jsx
│       ├── Settings.jsx
│       └── Logout.jsx
└── package.json
```
