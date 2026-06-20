# ShopZone — System Architecture & Overview

ShopZone is a modern, responsive, client-side E-Commerce application built using **React 19**, **Vite**, **Redux Toolkit**, **React Bootstrap** (for the customer-facing interface), and **Material UI (MUI)** (for the administrative panel). 

The platform runs entirely on the client side, simulating server-side latency, order processing, and database functionality via **LocalStorage**.

---

## 🏗️ High-Level Architecture

The application is structured around a single-page app (SPA) layout with routing handled by `react-router-dom`. The global state is managed by Redux, which handles user sessions, products, carts, orders, and users.

```mermaid
graph TD
    App[App.jsx / Root Router] --> AuthGuard[ProtectedRoute / GuestRoute]
    App --> Store[Redux Store]
    Store --> AuthSlice[authSlice]
    Store --> CartSlice[cartSlice]
    Store --> OrderSlice[ordersSlice]
    Store --> ProductSlice[productsSlice]
    Store --> UserSlice[usersSlice]
    
    AuthGuard --> AuthPages[Auth Pages: Login, Register]
    AuthGuard --> UserPages[Customer Pages: Home, Products, Detail, Cart, Checkout, Orders, Tracking, Profile]
    AuthGuard --> AdminPages[Admin Pages: Dashboard, CRUD, Inventory, Orders, Users]

    Store <--> LocalStorage[(LocalStorage Database)]
```

---

## 💾 LocalStorage "Database" Schema

Because there is no external database or API backend, data is persisted across sessions and page refreshes inside browser `localStorage` using the following keys:

| Key | Type | Description | Initialized with Seed Data? |
|---|---|---|---|
| `ecom_auth` | `Object` | Stores currently logged-in user information and authentication state. | No (None on start) |
| `ecom_users` | `Array` | List of all registered users (customers and administrators). | Yes (contains 1 default admin account) |
| `ecom_products` | `Array` | Catalog list of all products (with name, price, stock, ratings, image, etc.). | Yes (contains 12 seed products) |
| `ecom_orders` | `Array` | History of all placed orders containing ordered items, total pricing, status, etc. | No (Empty on start) |
| `ecom_cart_[userId]` | `Array` | Cart items specific to the user ID. | No (Empty on start) |

---

## 📂 Project Directory Structure

```
papa-website/
├── docs/                        # Detailed technical documentation
│   ├── overview.md              # System design & architecture
│   ├── routing_and_layout.md    # Router, navigation, and layout pages
│   ├── auth_module.md           # Login, registration, and access controls
│   ├── user_module.md           # Customer shopping flow and account management
│   ├── admin_module.md          # Dashboard, Inventory, Products, Orders, Users
│   ├── redux_state.md           # Redux Slices, Actions, and Store config
│   └── utils.md                 # Utilities & constants
├── public/                      # Static assets
├── src/
│   ├── assets/                  # CSS/Images/Icons
│   ├── components/              # Shared/Layout components
│   │   ├── admin/               # Admin navbar
│   │   └── user/                # User navbar & search layout
│   ├── pages/                   # Application pages
│   │   ├── admin/               # Back-office views (Dashboard, Products, Inventory, Orders, Users)
│   │   ├── auth/                # Session pages (Login, Register)
│   │   └── user/                # Front-office customer views (Home, Products, Details, Cart, Checkout, Orders, Tracking, Profile)
│   ├── store/                   # Redux state management
│   │   └── slices/              # Redux slices
│   ├── utils/                   # Helper functions and mock configs
│   ├── App.jsx                  # Main router config and bootstrap
│   ├── index.css                # Global stylesheet and custom themes
│   └── main.jsx                 # Entry point
├── index.html                   # HTML template
├── package.json                 # Project configuration
└── README.md                    # Quickstart guide
```
