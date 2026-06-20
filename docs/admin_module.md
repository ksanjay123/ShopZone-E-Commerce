# Administrative Module Documentation

This document describes the design, dashboard analytics, inventory management, product catalogs CRUD, order status modifications, and user logs controls for the ShopZone administrator interface (`src/pages/admin/`).

---

## 💻 1. Main Admin Console

### 📁 `src/pages/admin/AdminDashboard.jsx`
* **Purpose**: Provides administrative users with a quick, rich analysis of store metrics, recent orders, and stock warnings using **Material UI**.
* **Key Mechanisms**:
  - Displays 4 quick analytics widgets:
    1. **Total Revenue**: Sum total cost of all orders that are not `Cancelled` (using currency format helper).
    2. **Total Orders**: Length of the orders list. Also displays how many orders are currently `Pending`.
    3. **Products**: Count of cataloged products. Also displays how many items are low in stock.
    4. **Customers**: Total count of registered accounts where `role === 'user'`.
  - **Recent Orders Table**: Displays the 6 most recent orders sorted chronologically. Clicking on a row navigates to the Orders page.
  - **Top Rated Products**: List of the 5 highest-rated products, styled with a rating progress bar indicator.
  - **Low Stock alert**: Renders a warning card when any cataloged item's stock drops to 10 or fewer units.

### 📁 `src/pages/admin/AdminProducts.jsx`
* **Purpose**: Main administrative database viewer and controller supporting full CRUD (Create, Read, Update, Delete) capability on items.
* **Component State**:
  - `search`: Keyword matching.
  - `open`: Dialog form visibility.
  - `editing`: Stores the item payload if editing, or `null` if creating.
  - `form`: Object containing fields: `{ name, price, category, image, stock, description, rating, reviews }`.
  - `deleteConfirm`: Contains the product ID queued for deletion or `null`.
* **Action Handlers**:
  - **Create**: Clicking "Add Product" opens the dialog form initialized with `EMPTY_FORM`.
  - **Edit**: Clicking the Edit icon copies product fields into the state form.
  - **Save**: Validates inputs. Coerces pricing and stock quantities to numbers. If `editing` is true, dispatches `updateProduct(payload)`, otherwise generates a new ID and dispatches `addProduct(payload)`.
  - **Delete**: Prompts a safety confirm modal. Dispatches `deleteProduct(id)`.

---

## 📦 2. Back-Office Operations

### 📁 `src/pages/admin/AdminInventory.jsx`
* **Purpose**: Stock status monitor panel.
* **Key Mechanisms**:
  - Filters products by category or name.
  - Summarizes inventory status with 4 cards: `Total Products`, `Total Stock` (total units in store), `Low Stock` (≤10 units left), and `Out of Stock` (0 units left).
  - Displays a details table showing stock meters using Material UI `<LinearProgress />` color-coded by levels:
    - Stock = 0: Red bar and `Out of Stock` chip.
    - Stock ≤ 10: Orange bar and `Low Stock` chip.
    - Stock > 10: Green bar and `In Stock` chip.

### 📁 `src/pages/admin/AdminOrders.jsx`
* **Purpose**: Back-office order dispatcher dashboard. Allows status changing.
* **Key Mechanisms**:
  - Filter orders by status and search by Order ID or buyer name.
  - Renders rows with custom details:
    - Displays client contact details (name, email).
    - Status selection utilizes a `<Select />` dropdown listing the constants `ORDER_STATUSES`. Changing the select value dispatches `updateOrderStatus({ id, status })` which updates the global state and `ecom_orders` in localStorage.
    - Floating rows use a collapsible panel (`<Collapse />`) to reveal specific order items, shipping details, and cost summaries upon clicking the arrow icon.

### 📁 `src/pages/admin/AdminUsers.jsx`
* **Purpose**: Customer database manager log.
* **Key Mechanisms**:
  - Displays customer cards containing user avatar, email, role chip (`admin` or `user`), and count of orders placed.
  - Dynamic registration date estimator: calculates "Member Since" by decoding the base-36 timestamp embedded in user IDs (e.g., `parseInt(user.id.split('-')[0], 36)`).
  - Allows deleting customer accounts (excluding administrators) by dispatching `deleteUser(id)`.
