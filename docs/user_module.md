# Customer Module Documentation

This document describes all customer-facing page components under `src/pages/user/` and how they manage state, routing, and user interactions.

---

## 🛍️ 1. Main Shopping Views

### 📁 `src/pages/user/Home.jsx`
* **Purpose**: The storefront homepage of ShopZone, designed with glassmorphism styling and custom background gradients.
* **Component State**:
  - `search`: Input string for query parameters.
  - `activeCategory`: Currently selected filter category pill (defaults to `'All'`).
  - `featured`: Slice containing the first 8 products from the Redux store.
* **Key Mechanisms**:
  - Displays promotional banners, statistics counter badges (10K+ products, etc.), category list, and product cards.
  - Category buttons redirect users to `/products?cat=CategoryName`.
  - Search bar input redirects users to `/products?q=SearchKeyword` when clicking "Search" or pressing Enter.
  - Product card clicks trigger `navigate('/products/:id')` to view details.
  - "Add to Cart" checks if `user` is logged in; if not, redirects to `/login`, otherwise dispatches `addToCart(product)`.

### 📁 `src/pages/user/Products.jsx`
* **Purpose**: Advanced catalog filtering, searching, and sorting view.
* **Component State**:
  - `search`: Track keyword matching input.
  - `category`: Selected category.
  - `sortBy`: Dropdown selection (`default`, `price-asc`, `price-desc`, `rating`).
  - `priceRange`: Array `[min, max]` for slider filtering (defaults to `[0, 10000]`).
* **Filtering & Sorting Logic**:
  - Standard JavaScript filters are chained:
    1. Category match: `category === 'All' || p.category === category`
    2. Search query match: `p.name.toLowerCase().includes(search.toLowerCase())`
    3. Price bounds match: `p.price >= priceRange[0] && p.price <= priceRange[1]`
  - Sorting is applied using standard JS comparator arrays on `.sort()` based on price or ratings values.
  - Displays "Low Stock" warning badges on cards when `stock <= 5`.
  - If a filter combination yields no results, it renders a friendly empty state prompting to "Clear Filters".

### 📁 `src/pages/user/ProductDetail.jsx`
* **Purpose**: Details page for a specific product ID.
* **Component State**:
  - `qty`: Count of items selected to add (bounded by the product's maximum `stock` and minimum `1`).
  - `added`: Temporary confirmation visual state (resets after 2s).
* **Key Mechanisms**:
  - Uses `useParams()` to grab the product `id`, finding it inside the Redux products slice.
  - Renders custom stars rating visualization using a helper function:
    ```js
    '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating))
    ```
  - Recommends up to 4 related products sharing the same category.
  - "Buy Now" button automatically adds the item to the cart and immediately redirects the user to `/cart`.

---

## 🛒 2. Checkout & Order Flow

### 📁 `src/pages/user/Cart.jsx`
* **Purpose**: Customer shopping cart management.
* **Key Mechanisms**:
  - Uses Redux `items` from the cart slice. If no user is logged in, prompts to log in.
  - Displays a summary table of items, quantities, and individual subtotals.
  - Increments or decrements item quantities using `updateQuantity`. Decrementing to `0` automatically triggers `removeFromCart`.
  - **Pricing calculations**:
    - Subtotal = Sum of all `item.price * item.quantity`.
    - Shipping = Free if subtotal > ₹999, else flat ₹99 fee.
    - Total = Subtotal + Shipping.
  - Dynamically calculates and prompts user: "Add ₹X more for FREE shipping!" if subtotal < ₹999.

### 📁 `src/pages/user/Checkout.jsx`
* **Purpose**: Handles shipping information inputs, payment processing, and final order placement.
* **Component Steps**:
  1. **Shipping**: User enters shipping address information. Form fields are bounded by validation checks.
  2. **Payment**: Selects payment method: `card` (CVV/Expiry/Card No), `upi` (UPI ID), or Cash on Delivery (`cod`).
  3. **Confirmation**: Displays success splash screen with order tracking ID.
* **Payment Gateway Simulation & Order Dispatch**:
  - When placing an order, `setProcessing(true)` is activated to show a spinner.
  - A mock async request is simulated with a 2-second delay using:
    ```js
    await new Promise(r => setTimeout(r, 2000));
    ```
  - Automatically compiles the order model:
    ```js
    const order = {
      id: 'ORD-' + generateId().toUpperCase().slice(0, 8),
      userId: user.id,
      userName: user.name,
      items: [...items],
      shippingAddress: shipping,
      paymentMethod: payment.method,
      subtotal, shippingFee, total,
      status: 'Confirmed',
      placedAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')
    };
    ```
  - Dispatches `placeOrder(order)` and `clearCart()`, then sets step to `2` (Confirmation).

---

## 📦 3. History & Profile

### 📁 `src/pages/user/Orders.jsx`
* **Purpose**: History tracker list of all purchases made by the customer.
* **Key Mechanisms**:
  - Queries all orders from the Redux orders slice, filtering for `userId === user.id`.
  - Sorts them chronologically (most recent first) using `new Date(b.placedAt) - new Date(a.placedAt)`.
  - Color-codes status badges based on values: `Pending` (warning), `Confirmed` (info), `Processing` (primary), `Shipped` (secondary), `Out for Delivery` (warning), `Delivered` (success), `Cancelled` (danger).

### 📁 `src/pages/user/Tracking.jsx`
* **Purpose**: Step-by-step progress tracking for a given order ID.
* **Key Mechanisms**:
  - Uses `useParams()` to grab the order object.
  - Maps current order status string to steps indices using a lookup table:
    ```js
    const STATUS_TO_STEP = {
      'Pending': 0, 'Confirmed': 1, 'Processing': 2,
      'Shipped': 3, 'Out for Delivery': 4, 'Delivered': 5, 'Cancelled': -1
    };
    ```
  - Displays a vertical progress line. Steps completed are highlighted in primary orange, active step features a pulsing glow, and uncompleted steps are greyed out.
  - If status is `Cancelled`, replaces tracking stepper with a red warning cancellation card.

### 📁 `src/pages/user/Profile.jsx`
* **Purpose**: Shows personal info, spent stats, editable name/email form, and personalized product recommendations.
* **Key Mechanisms**:
  - Calculates total money spent by sum of totals on user's order list.
  - Toggling "Edit" exposes a text entry form. Saving updates the name/email records inside the LocalStorage user lists (`ecom_users`) and dispatches `updateUser` to refresh session data.
  - Generates personalized recommendations by matching categories of past order items to items available in catalog.
