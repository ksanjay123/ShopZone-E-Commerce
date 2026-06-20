# State Management & Redux Slices Documentation

This document describes the global state architecture, Redux Toolkit configurations, and slice reducers under `src/store/`.

---

## 🏗️ 1. Store Configuration (`src/store/index.js`)

The global application state is managed by a single Redux store configured using `configureStore` from `@reduxjs/toolkit`. 

### State Shape:
```json
{
  "auth": { "user": null, "isAuthenticated": false },
  "products": { "items": [], "loading": false },
  "cart": { "items": [], "userId": null },
  "orders": { "items": [] },
  "users": { "items": [] }
}
```

---

## 📁 2. Slice Reducer Details

### 🔑 `authSlice.js`
* **State Profile**:
  - `user`: Object containing information about the logged-in user (`id`, `name`, `email`, `role`) or `null`.
  - `isAuthenticated`: Boolean status indicating if the user is authenticated.
* **Initialization**:
  - Attempts to read from `localStorage.getItem('ecom_auth')`. If it exists, parses and initializes the state with it. Otherwise, defaults to `{ user: null, isAuthenticated: false }`.
* **Actions & Reducers**:
  - `login(payload)`: Sets `state.user = payload`, sets `isAuthenticated = true`, and saves the credentials to localStorage.
  - `logout()`: Clears the state user data, sets `isAuthenticated = false`, and removes the `ecom_auth` key from localStorage.
  - `updateUser(payload)`: Merges user changes into the state, saving the updated session data to localStorage.

### 📦 `productsSlice.js`
* **State Profile**:
  - `items`: Array of products.
  - `loading`: Boolean state indicator.
* **Initialization**:
  - Checks if `ecom_products` exists in localStorage. If not, seeds the database with `SEED_PRODUCTS` (12 default products across various categories) and saves it to localStorage.
* **Actions & Reducers**:
  - `setProducts(payload)`: Overwrites the products list in state and localStorage.
  - `addProduct(payload)`: Appends a new product to the list and updates localStorage.
  - `updateProduct(payload)`: Finds a product by its ID and updates its properties, then updates localStorage.
  - `deleteProduct(payload)`: Filters out the product with the specified ID and updates localStorage.

### 🛒 `cartSlice.js`
* **State Profile**:
  - `items`: Array of items currently in the cart, where each item contains `{ id, name, price, quantity, image }`.
  - `userId`: The ID of the user to whom the cart belongs.
* **Storage Isolation**:
  - Carts are stored separately for each user to prevent cart merging when switching accounts. Storage key: `ecom_cart_${userId}`.
* **Actions & Reducers**:
  - `loadCartForUser(payload)`: Sets the current `userId` and pulls the corresponding cart items list from localStorage.
  - `addToCart(payload)`: Adds an item to the cart. If the item already exists in the cart, it increments its quantity by the specified amount (defaults to 1). Saves the updated cart to localStorage.
  - `removeFromCart(payload)`: Removes an item from the cart by its ID and saves the updated cart.
  - `updateQuantity(payload)`: Updates the quantity of a specific item in the cart.
  - `clearCart()`: Empties the cart items array and clears the user's cart in localStorage.

### 🧾 `ordersSlice.js`
* **State Profile**:
  - `items`: Array of all orders placed on the platform.
* **Initialization**:
  - Loads orders from `localStorage.getItem('ecom_orders')` or defaults to an empty array `[]`.
* **Actions & Reducers**:
  - `placeOrder(payload)`: Appends a new order object to the orders list and saves it to localStorage.
  - `updateOrderStatus(payload)`: Finds an order by its ID and updates its status (e.g., `Processing`, `Shipped`). Saves the updated orders list to localStorage.
  - `refreshOrders()`: Refreshes the orders list in state by reloading it from localStorage.

### 👤 `usersSlice.js`
* **State Profile**:
  - `items`: Array of all registered users on the platform.
* **Initialization**:
  - Checks if `ecom_users` exists in localStorage. If not, seeds the database with the default admin account and saves it.
* **Actions & Reducers**:
  - `registerUser(payload)`: Appends a new user to the list and saves it to localStorage.
  - `refreshUsers()`: Reloads the users list from localStorage.
  - `deleteUser(payload)`: Filters out a user by ID and saves the updated list to localStorage.
