# ShopZone — Client-Side E-Commerce Platform

ShopZone is a modern, responsive, and visually stunning client-side E-Commerce application. It is engineered with **React 19**, **Vite**, **Redux Toolkit** for state management, **React Bootstrap** for customer views, and **Material UI (MUI)** for the administrative panel.

Since this application is serverless, all database states (products, user registries, carts, and order details) are persisted locally in the user's browser using **LocalStorage**.

---

## 🚀 Live Demo & Development Run

### Installation
First, install the required packages:
```bash
npm install
```

### Run Locally
Start the development server:
```bash
npm run dev
```
The app will run locally at **http://localhost:5173**.

---

## 🔑 Default Credentials

The system seeds a single administrator account during initialization. The registered administrator account is:

* **Role**: Admin
* **Registered Email**: `admin@shop.com`
* **Password**: `admin123`
* **Landing Page**: `/admin` (redirects automatically)

Customers can register a new account on the signup page (which defaults to the `user` role and lands on `/`).

---

## 🏗️ Core Modules & Pages

The application is split into three main modules:

### 1. Authentication Module (React Bootstrap)
- **Login**: Styled modal/card layout supporting username/password matching.
- **Register**: New customer registration form with automatic default role assignment.

### 2. Customer Module (React Bootstrap)
- **Home**: Banner slider, category navigation pills, search bar, and featured items list.
- **Products Catalog**: Multi-filtering (by search text, category, price range) and sorting (by rating or price).
- **Product Detail**: Multi-quantity selector, star ratings display, and category-based recommendations.
- **Shopping Cart**: Real-time item additions, deletions, quantity adjustment, and shipping thresholds tracker.
- **Checkout Process**: Multi-step shipping information validation, mock payment gateway, and order receipt screen.
- **Order History**: History of purchases sorted chronologically with dynamic order status indicators.
- **Live Tracking**: Milestones progress bar detailing order dispatch status.
- **User Profile**: Personal information editor, spent metrics, and custom product recommendations.

### 3. Administrator Console (Material UI)
- **Dashboard**: Core business analytics (total revenue, order metrics, inventory status), top products, and low stock lists.
- **Products Management**: Catalog editor with dialog controls supporting CRUD operations (Add, Edit, Delete).
- **Inventory Monitor**: Real-time indicator displaying stock gauges (In Stock, Low Stock, Out of Stock).
- **Orders Dispatcher**: Global orders list. Provides selectors to update tracking status (`Confirmed` ➔ `Processing` ➔ `Shipped` ➔ `Out for Delivery` ➔ `Delivered` or `Cancelled`).
- **Users Log**: List of registered client accounts showing active order metrics and base-36 registration date estimation.

---

## 🛠️ Key Technical Workflows

### 🔐 How Authentication Works
1. All user credentials reside in the browser `localStorage['ecom_users']` JSON array.
2. During login, a mock async delay of `600ms` is initiated to simulate backend request latency.
3. The helper `getUserByEmail(email)` searches the local array. If the email exists and the plain-text passwords match, the session is approved.
4. The user profile is stored under `localStorage['ecom_auth']` to persist sessions on page refresh.
5. Role-based routing guards (`ProtectedRoute`, `GuestRoute`) intercept changes in `react-router-dom` to direct authenticated users to their authorized workspace.

### 💳 How the Payment Gateway is Integrated
1. Checkout contains shipping validation forms. Once shipping information is approved, the user enters payment parameters.
2. Supported methods are Credit/Debit card validation, mock UPI ID matching, or Cash on Delivery (COD).
3. Clicking "Place Order" activates `setProcessing(true)` and spawns an asynchronous promise:
   ```javascript
   await new Promise(r => setTimeout(r, 2000));
   ```
4. Upon resolution of the simulated delay, a unique tracking ID is generated (`ORD-` + random base-36 string).
5. The order object compiles total costs, user reference metadata, item lists, and delivery estimates before dispatching to `localStorage['ecom_orders']`.
6. The cart is cleared, and the client is redirected to the confirmation screen.

---

## 🗂️ Detailed Technical Documentation (`docs/`)

For a deeper dive into code implementations, files, and state architectures, explore the documentation files under the `docs/` folder:

* **[overview.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/overview.md)**: High-level visual system design, storage schemas, and directory layouts.
* **[routing_and_layout.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/routing_and_layout.md)**: Entry points (`main.jsx`, `App.jsx`), global styles, navigation layouts, and Protected Routing Guards.
* **[auth_module.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/auth_module.md)**: Security forms, registration validation checks, and default administrative credentials.
* **[user_module.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/user_module.md)**: End-to-end customer shopping experiences, detail views, and tracking pages.
* **[admin_module.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/admin_module.md)**: Administrative dashboard analytics, catalog management, inventory monitors, and order status advance selectors.
* **[redux_state.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/redux_state.md)**: Redux Toolkit global store configuration, slice actions, state shapes, and reducers.
* **[utils.md](file:///c:/Users/Shreyansh%20Verma/Desktop/papa-website/docs/utils.md)**: Helper scripts, date utilities, base-36 ID generators, currency formatters, and static arrays.
