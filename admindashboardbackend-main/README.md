# DashStack Backend

Node.js + Express REST API for the DashStack admin dashboard. Connected to MongoDB via Mongoose.

## Quick Start

```bash
npm install
# Create a .env file (see below)
npm run dev
```

Server runs at **http://localhost:3000**

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/Analyzer
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
```

## API Endpoints

### Auth — `/auth`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register user |
| POST | `/auth/login` | Login user |

### Dashboard — `/dashboard`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dashboard/stats` | Get dashboard KPI stats |

### Products — `/product`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/product/allproduct` | Get all products |
| POST | `/product/allproduct` | Get products by category |
| POST | `/product/insert` | Add product (multipart/form-data) |
| PATCH | `/product/addfavoriteproduct` | Toggle favorite |
| POST | `/product/seed` | Seed default products |

### Favorites — `/favorites`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/favorites/all` | Get all favorited products |

### Orders — `/orders`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/orders/all` | Get all orders |
| POST | `/orders/seed` | Seed default orders |

### Sales Chart — `/saleschart`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/saleschart/data` | Get chart data + recent deals |

### Email — `/emaildata`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/emaildata/data` | Get all emails (grouped by contact) |
| POST | `/emaildata/sent` | Send an email |

### Team — `/team`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/team/all` | Get all team members |
| POST | `/team/add` | Add a team member |
| DELETE | `/team/:id` | Delete a team member |
| POST | `/team/seed` | Seed default members |

### Contacts — `/contact`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/contact/all` | Get all contacts |
| POST | `/contact/add` | Add a contact |
| DELETE | `/contact/:id` | Delete a contact |
| POST | `/contact/seed` | Seed default contacts |

### Invoices — `/invoice`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/invoice/all` | Get all invoices |
| POST | `/invoice/add` | Create an invoice (auto-generates ID, calculates total) |
| PATCH | `/invoice/:id/status` | Update invoice status |
| DELETE | `/invoice/:id` | Delete an invoice |
| POST | `/invoice/seed` | Seed default invoices |

### Todos — `/todo`
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todo/all` | Get all todos |
| POST | `/todo/add` | Add a todo |
| PATCH | `/todo/:id/toggle` | Toggle done status |
| DELETE | `/todo/:id` | Delete a todo |
| POST | `/todo/seed` | Seed default todos |

## Database Models

| Model | Collection | Fields |
|-------|-----------|--------|
| Userdetail | userdetails | name, lastname, email, gender, token |
| productdetail | productdetails | category, type, brand, productName, piece, price, selectedColor, rating, favorites, image |
| Mailboxdetail | mailboxdetails | from, to, subject, date, text, messageId, starred, label |
| Orderdetail | orderdetails | order_id, buyer_name, buyer_address, status, buy_product_type, buy_product_name, count, amount, date |
| Teamdetail | teamdetails | name, role, dept, avatar, color, projects, tasks |
| Contactdetail | contactdetails | name, role, email, phone, status, avatar, color |
| Invoicedetail | invoicedetails | invoiceId, client, date, due, items[], amount, status |
| Tododetail | tododetails | text, done, priority |

## Seeding Data

After starting the server, seed initial data by sending POST requests:

```bash
curl -X POST http://localhost:3000/product/seed
curl -X POST http://localhost:3000/orders/seed
curl -X POST http://localhost:3000/team/seed
curl -X POST http://localhost:3000/contact/seed
curl -X POST http://localhost:3000/invoice/seed
curl -X POST http://localhost:3000/todo/seed
```

Each seed endpoint only inserts data if the collection is empty.

## Folder Structure

```
admindashboardbackend-main/
├── index.js                  # Express setup, route registration
├── db.js                     # MongoDB connection
├── seed.js                   # Auto-seed on startup (products, orders)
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
```
