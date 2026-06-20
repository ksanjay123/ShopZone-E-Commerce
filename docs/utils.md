# Utilities & Helpers Documentation

This document describes the utility helpers and static configurations defined under `src/utils/helpers.js`.

---

## 📁 `src/utils/helpers.js`

This file houses pure helper functions and static category/status lists used to support client-side logic, mock API actions, and data formatting.

### 💾 LocalStorage Getters
* **`getUsers()`**:
  - **Function**: Retrieves and parses the JSON array stored under `ecom_users` in localStorage.
  - **Safety**: Wrapped in a `try...catch` block. If parsing fails or the key does not exist, it returns an empty array `[]`.
* **`getUserByEmail(email)`**:
  - **Function**: Finds a user in the parsed list retrieved from `getUsers()` whose email matches the input parameter (compares lowercased/trimmed values).
* **`getProducts()`**:
  - **Function**: Retrieves and parses the JSON array stored under `ecom_products` in localStorage.
  - **Safety**: Returns `[]` on failure.
* **`getOrders()`**:
  - **Function**: Retrieves and parses the JSON array stored under `ecom_orders` in localStorage.
  - **Safety**: Returns `[]` on failure.

---

### 🆔 ID Generator
* **`generateId()`**:
  - **Function**: Creates a randomized alphanumeric unique identifier string.
  - **Implementation**:
    ```js
    Date.now().toString(36) + Math.random().toString(36).substr(2)
    ```
  - **Details**: Combines the current epoch time in base-36 with a random float converted to base-36. This is used when registering users, adding new products, or tracking orders.

---

### 💵 Pricing Formatter
* **`formatPrice(price)`**:
  - **Function**: Formats numeric prices into standard Indian Rupee (INR) currency representation.
  - **Implementation**:
    ```js
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price)
    ```
  - **Example**: `2999` is formatted as `₹2,999`.

---

### 🗂️ Static Configuration Arrays
* **`CATEGORIES`**:
  - **Values**: `['All', 'Electronics', 'Footwear', 'Accessories', 'Bags', 'Clothing', 'Home & Kitchen', 'Sports']`
  - **Usage**: Used to render category navigation tabs in customer pages, select options in admin catalog filters, and assign categories during product creations.
* **`ORDER_STATUSES`**:
  - **Values**: `['Pending', 'Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled']`
  - **Usage**: Used in administrative status updates dropdowns to advance orders through the processing workflow.
* **`TRACKING_STEPS`**:
  - **Values**: `['Order Placed', 'Order Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered']`
  - **Usage**: Maps directly to the timeline milestones rendered on the customer order tracking screen.
