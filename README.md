# DashStack — Admin Dashboard

A full-stack admin dashboard with a React frontend and Node.js/Express backend, connected to MongoDB. Features product management, order tracking, a live Gmail inbox, team/contact/invoice/todo management, and 16+ UI pages. The frontend works independently with dummy data when the backend is offline.

---

## Table of Contents

- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Local Setup](#local-setup)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Frontend Offline Mode](#frontend-offline-mode)
- [API Reference](#api-reference)
- [Functional Walkthrough](#functional-walkthrough)
- [Database Models](#database-models)
- [Folder Structure](#folder-structure)

---

## Project Structure

```
adminfull/
├── admindashboardbackend-main/     # Node.js + Express API
└── adminDashboard-main/            # React frontend
```

---

## Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | REST API server |
| MongoDB + Mongoose | Database & ODM |
| Multer | Image file uploads |
| Nodemailer | Sending welcome emails via Gmail |
| IMAP (node-imap) | Fetching emails from Gmail inbox |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |
| nodemon | Auto-restart in development |

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| React Router v7 | Client-side routing |
| Material UI (MUI) v7 | Component library & styling |
| TanStack React Query | Server state & data fetching |
| Recharts | Charts and graphs |
| Axios | HTTP client |
| Framer Motion | Animations |

---

## Local Setup

### Prerequisites

Make sure the following are installed on your machine:

- **Node.js** v18 or higher
- **MongoDB** (Community Server)
- **Git**
- A **Gmail account** with 2-Step Verification enabled and an **App Password** generated (only needed for the Inbox feature)

> To generate a Gmail App Password:
> 1. Go to [myaccount.google.com](https://myaccount.google.com)
> 2. Navigate to **Security > 2-Step Verification > App passwords**
> 3. Create a new app password and copy the 16-character code

---

### Backend Setup

```bash
cd admindashboardbackend-main
npm install
# Create a .env file (see Environment Variables section)
npm run dev
```

The backend will start at: **http://localhost:3000**

After the server starts, seed the database:

```bash
curl -X POST http://localhost:3000/product/seed
curl -X POST http://localhost:3000/orders/seed
curl -X POST http://localhost:3000/team/seed
curl -X POST http://localhost:3000/contact/seed
curl -X POST http://localhost:3000/invoice/seed
curl -X POST http://localhost:3000/todo/seed
```

Each seed endpoint only inserts data if the collection is empty.

---

### Frontend Setup

```bash
cd adminDashboard-main
npm install
npm start
```

> Since the backend runs on port 3000, React will detect the conflict and ask:
> **"Would you like to run the app on another port instead?"** — Press **Y**

The frontend will start at: **http://localhost:3001** (or the next available port)

> **Note:** The frontend works without the backend. All pages display dummy data when the backend is unreachable.

---

## Environment Variables

Create a `.env` file inside `admindashboardbackend-main/` with the following:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/Analyzer
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
```

| Variable | Description |
|---|---|
| `PORT` | Port the Express server runs on |
| `MONGO_URI` | MongoDB connection string |
| `EMAIL_USER` | Your Gmail address (used for sending & reading emails) |
| `EMAIL_PASS` | Gmail App Password (NOT your account password) |

> **Important:** Never commit the `.env` file to version control.

---

## Running the Project

Open **3 separate terminals**:

**Terminal 1 — MongoDB**
```bash
mongod
```

**Terminal 2 — Backend**
```bash
cd admindashboardbackend-main
npm run dev
```

**Terminal 3 — Frontend**
```bash
cd adminDashboard-main
npm start
```

Open your browser and go to the frontend URL shown in the terminal.

---

## Frontend Offline Mode

The frontend uses a centralized API service (`src/api/apiService.js`) that wraps every backend call with a try/catch. When the backend is unreachable, it returns dummy data from `src/api/dummyData.js`.

**What works offline:**
- All pages render with sample data (dashboard stats, products with local images, orders, emails, team members, contacts, invoices, todos)
- Navigation, search, filtering, sorting, and pagination all work
- Add/delete/toggle actions work in-memory (not persisted)

**What requires the backend:**
- Persistent data storage (MongoDB)
- Product image uploads
- Live Gmail inbox (IMAP polling)
- User authentication

When the backend connects, all data automatically switches from dummy to live.

---

## API Reference

Base URL: `http://localhost:3000`

### Auth — `/auth`
| Method | Endpoint | Description | Body |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | `{ name, lastname, email, gender, password }` |
| POST | `/auth/login` | Login a user | `{ email, password }` |

### Dashboard — `/dashboard`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/stats` | Get KPI stats (totalUsers, totalOrders, totalSales, totalPending) |

### Products — `/product`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/product/allproduct` | Get all products |
| POST | `/product/allproduct` | Get products by category |
| POST | `/product/insert` | Add product (multipart/form-data with image) |
| PATCH | `/product/addfavoriteproduct` | Toggle favorite status |
| POST | `/product/seed` | Seed default products |

### Favorites — `/favorites`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/favorites/all` | Get all favorited products |

### Orders — `/orders`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/orders/all` | Get all orders sorted by date |
| POST | `/orders/seed` | Seed default orders |

### Sales Chart — `/saleschart`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/saleschart/data` | Get chart data array + last 6 deals |

### Email — `/emaildata`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/emaildata/data` | Get all emails grouped by contact |
| POST | `/emaildata/sent` | Send an email |

### Team — `/team`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/team/all` | Get all team members |
| POST | `/team/add` | Add a member (auto-generates avatar initials) |
| DELETE | `/team/:id` | Delete a member |
| POST | `/team/seed` | Seed default members |

### Contacts — `/contact`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/contact/all` | Get all contacts |
| POST | `/contact/add` | Add a contact |
| DELETE | `/contact/:id` | Delete a contact |
| POST | `/contact/seed` | Seed default contacts |

### Invoices — `/invoice`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/invoice/all` | Get all invoices |
| POST | `/invoice/add` | Create invoice (auto-generates ID, calculates total from line items) |
| PATCH | `/invoice/:id/status` | Update invoice status (paid/pending/overdue) |
| DELETE | `/invoice/:id` | Delete an invoice |
| POST | `/invoice/seed` | Seed default invoices |

### Todos — `/todo`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/todo/all` | Get all todos |
| POST | `/todo/add` | Add a todo |
| PATCH | `/todo/:id/toggle` | Toggle done/undone |
| DELETE | `/todo/:id` | Delete a todo |
| POST | `/todo/seed` | Seed default todos |

---

## Functional Walkthrough

### 1. Dashboard
**Route:** `/dashboard`

Shows 4 KPI cards (Total Users, Total Orders, Total Sales, Total Pending) fetched from the backend. Below is a Sales Chart (Recharts area chart) and a Recent Deals table.

### 2. Products
**Route:** `/product`

Product grid with images, names, prices, and ratings. Click the heart icon to toggle favorites (persisted to DB). Fetches from `/product/allproduct`.

### 3. Product Stock
**Route:** `/productlist`

Paginated table (5 rows/page) with image, name, category, price, stock, and colors. **Add Product** button opens a form with image upload support (JPEG/PNG/GIF, max 5MB).

### 4. Order List
**Route:** `/orderlist`

Filterable order table with date, product type, and status filters. Uses virtualized table rows for performance.

### 5. Inbox
**Route:** `/inbox`

Live Gmail inbox. The backend polls Gmail via IMAP every 30 seconds. The frontend uses React Query to refetch every 3 seconds. Left sidebar shows folders/labels, right panel shows conversation threads with reply functionality.

### 6. Favorites
**Route:** `/favorite`

Grid of all products marked as favorite. Fetched from `/favorites/all`.

### 7. Pricing
**Route:** `/pricing`

Static pricing page with 3 plans (Starter, Pro, Enterprise) and a monthly/yearly billing toggle.

### 8. Calendar
**Route:** `/calendar`

Interactive monthly calendar with navigation, today highlight, and an upcoming events sidebar.

### 9. To-Do
**Route:** `/todo`

Task manager with backend persistence. Add tasks with priority (High/Medium/Low), check/uncheck to toggle done, delete with the x button. Filter by All/Active/Done. Priority legend sidebar shows counts.

### 10. Contact
**Route:** `/contact`

Contact card grid with backend persistence. **+ Add Contact** opens a modal with name, role (dropdown), email, phone, status, and avatar color picker. Search filters by name or email. Delete contacts with the x button.

### 11. Invoice
**Route:** `/invoice`

Full invoice management with backend persistence. Summary cards show Paid/Pending/Overdue counts. Filter tabs by status. **+ New Invoice** opens a modal with client name, dates, status, and dynamic line items (description, qty, price) with live total calculation. **View** button shows full invoice detail. Status can be changed inline via dropdown. Delete with the Delete button.

### 12. UI Elements
**Route:** `/uielements`

Showcase of MUI components: buttons, badges/chips, progress bars, spinners, toggles/sliders, and alerts.

### 13. Team
**Route:** `/team`

Team member cards with backend persistence. **+ Add Member** opens a modal with name, role, department (dropdown), avatar color picker, projects, and tasks. Department summary row shows member counts. Delete members with the x button.

### 14. Table
**Route:** `/table`

Data table with search, column sorting, pagination (5 rows/page), and status badges. **Export CSV** button downloads the current filtered/sorted data as a `.csv` file.

### 15. Settings
**Route:** `/settings`

Account settings with profile information, notification toggles, and password change form.

### 16. Logout
**Route:** `/logout`

Logout confirmation with auto-redirect to dashboard after 3 seconds.

---

## Database Models

| Model | Collection | Key Fields |
|-------|-----------|------------|
| Userdetail | userdetails | name, lastname, email, gender, token (hashed password) |
| productdetail | productdetails | category, type, brand, productName, piece, price, selectedColor[], rating, favorites, image |
| Mailboxdetail | mailboxdetails | from, to, subject, date, text, messageId, starred, label |
| Orderdetail | orderdetails | order_id, buyer_name, buyer_address, status, buy_product_type, buy_product_name, count, amount, date |
| Teamdetail | teamdetails | name, role, dept, avatar, color, projects, tasks |
| Contactdetail | contactdetails | name, role, email, phone, status, avatar, color |
| Invoicedetail | invoicedetails | invoiceId, client, date, due, items[{description, qty, price}], amount, status |
| Tododetail | tododetails | text, done, priority |

---

## Folder Structure

```
admindashboardbackend-main/
├── index.js                  # Express setup, route registration
├── db.js                     # MongoDB connection
├── seed.js                   # Auto-seed on startup
├── .env                      # Environment variables (not committed)
├── package.json
├── Model/
│   ├── Userdetail.js
│   ├── productdetail.js
│   ├── Mailboxdetail.js
│   ├── Orderdetail.js
│   ├── Teamdetail.js
│   ├── Contactdetail.js
│   ├── Invoicedetail.js
│   └── Tododetail.js
├── routes/
│   ├── usercredential.js     # /auth
│   ├── productfetcher.js     # /product
│   ├── favorites.js          # /favorites
│   ├── orders.js             # /orders
│   ├── dashboard.js          # /dashboard
│   ├── saleschart.js         # /saleschart
│   ├── mailfetcher.js        # /emaildata
│   ├── imap_fetch.js         # Gmail IMAP polling
│   ├── mailer.js             # Nodemailer sender
│   ├── team.js               # /team
│   ├── contact.js            # /contact
│   ├── invoice.js            # /invoice
│   └── todo.js               # /todo
├── uploads/                  # Product images
└── Views/
    └── welcomeemail.handlebars

adminDashboard-main/
├── public/
│   ├── index.html                 # Title: DashStack App
│   ├── dashstack-favicon.svg      # Custom favicon
│   └── manifest.json
├── src/
│   ├── App.js                     # Layout, routes, sidebar toggle state
│   ├── index.js                   # ReactDOM entry
│   ├── api/
│   │   ├── apiService.js          # Centralized API calls with dummy fallback
│   │   └── dummyData.js           # Offline fallback data for all endpoints
│   ├── Assets/                    # Images and SVG icons
│   ├── Styles/                    # CSS files
│   ├── component/
│   │   ├── Navbar.jsx             # Top bar with hamburger sidebar toggle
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
│   └── pages/
│       ├── Dashboard.jsx          # /dashboard
│       ├── Product.jsx            # /product
│       ├── Productlist.jsx        # /productlist
│       ├── Orderlist.jsx          # /orderlist
│       ├── Inbox.jsx              # /inbox
│       ├── Favorites.jsx          # /favorite
│       ├── Pricing.jsx            # /pricing
│       ├── Calendar.jsx           # /calendar
│       ├── Todo.jsx               # /todo
│       ├── Contact.jsx            # /contact
│       ├── Invoice.jsx            # /invoice
│       ├── UIElements.jsx         # /uielements
│       ├── Team.jsx               # /team
│       ├── Table.jsx              # /table
│       ├── Settings.jsx           # /settings
│       └── Logout.jsx             # /logout
└── package.json
```

---

## Notes

- The frontend works independently without the backend — all pages render with dummy fallback data.
- Product images are stored locally in `admindashboardbackend-main/uploads/`. For production, use cloud storage (e.g. AWS S3 or Cloudinary).
- The Gmail IMAP service polls every 30 seconds. Make sure your Gmail account has IMAP access enabled.
- The `.env` file contains sensitive credentials. Never push it to a public repository.
- The sidebar can be toggled open/closed using the hamburger icon in the navbar.
#   a d m i n d a s h b o a r d  
 