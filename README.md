# POS Admin Dashboard

A React-based admin dashboard for a Point-of-Sale (POS) system with a clean, modern UI.

## Tech Stack

- **React 19** + **Vite 8** (JavaScript, JSX)
- **Tailwind CSS v4** (utility-first styling with dark mode)
- **Motion** (animations, successor to Framer Motion)
- **lucide-react** (icons)
- **Oxlint** (Rust-based linter)

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # State-based router
├── index.css             # Global styles + Tailwind
├── layout/               # Layout components
│   ├── Layout.jsx        # Main layout (sidebar + navbar + content)
│   ├── Navbar.jsx        # Top navigation bar
│   └── Sidebar.jsx       # Side navigation menu
├── components/           # Top-level page sections
│   ├── Dashboard.jsx
│   ├── Sales.jsx
│   ├── Products.jsx
│   ├── Purchases.jsx
│   ├── Inventory.jsx
│   ├── Customers.jsx
│   ├── Employees.jsx
│   ├── Accounts.jsx
│   ├── Reports.jsx
│   ├── Settings.jsx
│   ├── Users.jsx
│   └── Notifications.jsx
└── pages/                # Sub-page components
    ├── sales/            # NewSales, SaleList, Returns
    ├── products/         # AllProducts, Categories, Brands, Barcodes
    ├── purchases/        # PurchaseOrders, Suppliers
    ├── inventory/        # StockList, StockAdjustments, StockTransfer
    ├── customers/        # CustomerList, CustomerGroups
    ├── employees/        # EmployeeList, Attendance, Payroll, Schedule
    ├── accounts/         # Expenses, Payments, Transactions
    ├── reports/          # SalesReport, PurchaseReport, InventoryReport, ProfitLoss
    ├── settings/         # StoreSettings, InvoiceSetup, Tax, Currency, Backup
    ├── users/            # UsersList, Roles
    └── notifications/    # Messages, Alerts
```

## Features

- **Dashboard** — overview with stats and charts
- **Sales Management** — new sales, sale list, returns
- **Product Management** — products, categories, brands, barcodes
- **Purchase Management** — purchase orders, suppliers
- **Inventory Management** — stock list, adjustments, transfers
- **Customer Management** — customer list, groups
- **Employee Management** — employee list, attendance, payroll, schedule
- **Accounts** — expenses, payments, transactions
- **Reports** — sales, purchase, inventory, profit/loss
- **Settings** — store, invoice, tax, currency, backup
- **User Management** — users list, roles
- **Notifications** — messages, alerts
- **Dark Mode** — toggleable with localStorage persistence

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output will be in the `dist/` directory.

## Lint

```bash
npm run lint
```
