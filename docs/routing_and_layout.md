# Routing & Global Layout Documentation

This document describes the entry points, global styling, main routing architecture, role-based navigation guards, and navigation layouts of ShopZone.

---

## 📁 1. Entry Points & Global Configuration

### `src/main.jsx`
* **Purpose**: The absolute entry point for the React application in the browser.
* **How it works**:
  - Sets up the DOM mount point using React 18/19 `createRoot` targetting `div#root` in `index.html`.
  - Wraps the root `<App />` component in React's `<StrictMode>` to highlight potential rendering side-effects.
  - Imports `index.css` to inject the design system globally.

### `src/App.jsx`
* **Purpose**: Core application setup containing the Redux store provider, browser router, layout side effects, and route mapping.
* **How it works**:
  - Wraps the application inside `<Provider store={store}>` and `<Router>` to distribute global state and routing capabilities.
  - Houses the `<AppContent />` subcomponent, which checks if a user session is active.
  - When a user logs in, it triggers Redux actions `loadCartForUser(user.id)`, `refreshOrders()`, and `refreshUsers()` to load user-specific information from local storage.
  - Defines all application routes divided into Public, Guest-only, User-only, and Admin-only spaces.

---

## 🛡️ 2. Route Protection & Guards

### `src/components/ProtectedRoute.jsx`
* **Purpose**: Restricts access to specific paths based on user session status and permissions.
* **Components Exported**:
  1. **`ProtectedRoute`**:
     - Checks Redux auth status (`isAuthenticated`). If not authenticated, redirects the client to `/login`.
     - Validates the `requiredRole` argument (e.g. `admin` or `user`). If the logged-in user does not match the required role, it redirects them to their appropriate dashboard (`/admin` for administrator, `/` for normal user).
  2. **`GuestRoute`**:
     - Prevents logged-in users from viewing authorization forms (Login/Register).
     - If an authenticated user tries to access these routes, they are redirected to `/admin` or `/` based on their role.

---

## 🎨 3. Styling & Branding

### `src/index.css`
* **Purpose**: Establishes the application's visual layout, styling variables, and modern glassmorphic look.
* **Design Tokens & Features**:
  - Imports the *Inter* font from Google Fonts.
  - Defines HSL theme color tokens (e.g., orange primary `#f97316`, dark theme background `#0f0f1a`, card background `rgba(255,255,255,0.05)`).
  - Implements global overrides for Bootstrap and Material UI components to ensure visual harmony.
  - Styled scrollbars and layout resets.

---

## 🧭 4. Navigation Headers

### `src/components/admin/AdminNavbar.jsx`
* **Purpose**: A fixed top navigation bar and responsive sidebar drawer tailored for administrator tasks, utilizing **Material UI**.
* **Key Features**:
  - Displays administrative branding and logged-in admin initials inside an Avatar.
  - Sidebar Drawer contains navigation elements: `Dashboard`, `Products`, `Inventory`, `Orders`, and `Users`.
  - Visually highlights the active link path based on the current `useLocation().pathname`.
  - Provides a Logout button that triggers the `logout()` reducer and navigates the user back to `/login`.

### `src/components/user/UserNavbar.jsx`
* **Purpose**: Sticky header navigation for standard customer views, utilizing **React Bootstrap**.
* **Key Features**:
  - Logo redirects back to the Home page.
  - Displays general links: `Home`, `Products`.
  - Shows a shopping cart icon with a real-time floating badge indicating the sum of all product quantities currently inside the cart.
  - A dropdown menu displays the user's name, providing routes to `My Profile`, `My Orders`, or to trigger `logout()`. If no user is logged in, it shows `Login` and `Register` CTA buttons.
