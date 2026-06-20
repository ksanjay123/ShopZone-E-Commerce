# Authentication Module Documentation

This document describes the design, fields, actions, and validation logic of the user authentication views.

---

## 🔐 1. System Credential Mechanics

All accounts (users and administrators) are managed on the client side using a simulated database workflow:
1. **User Accounts List**: Stored as a JSON array in LocalStorage under the `ecom_users` key.
2. **Session Storage**: Current session details are stored under `ecom_auth`. If this key exists and contains user properties, the user is treated as logged-in when the page loads.

### 🔑 Demo Accounts
The system is seeded with one default admin account in `usersSlice.js`:
- **Email**: `admin@shop.com`
- **Password**: `admin123`
- **Role**: `admin`

---

## 📂 2. File-by-File Detail

### 📁 `src/pages/auth/Login.jsx`
* **Purpose**: Provides a styled Bootstrap sign-in form for administrators and customers.
* **Component State**:
  - `form`: Object containing `{ email, password }` representing form inputs.
  - `error`: String representation of form validation or credentials matching issues.
  - `loading`: Boolean status during submission delay.
* **Authentication Flow**:
  - Validates that email and password fields are filled.
  - Calls `getUserByEmail(email)` helper from `utils/helpers.js` (looks up within the `ecom_users` array).
  - Simulates a backend delay (`setTimeout` for 600ms) to model real-world API requests.
  - Performs case-insensitive matching of emails and a strict password equality check (`user.password === password`).
  - **Success Route**:
    - Dispatches the `login(user)` action, which updates the Redux store state and sets `ecom_auth` in localStorage.
    - Dispatches `loadCartForUser(user.id)` to load user-specific cart entries.
    - Redirects to `/admin` if the user's role is `admin`, or `/` if their role is `user`.
  - **Failure Route**:
    - Sets an error message ("Invalid email or password.") and halts the authentication process.

---

### 📁 `src/pages/auth/Register.jsx`
* **Purpose**: Handles new user signups, assigning them the default role of `'user'`.
* **Component State**:
  - `form`: Object containing `{ name, email, password, confirm }`.
  - `error`: Warning alerts printed if the validation checks fail.
  - `loading`: Submission indicator flag.
* **Validation Checks**:
  1. **Password Match**: Ensures `form.password === form.confirm`.
  2. **Password Length**: Enforces a minimum password length of **6 characters**.
  3. **Duplicate Email Check**: Looks up email using `getUserByEmail`. If found, alerts "Email already registered."
* **Registration Flow**:
  - Simulates API delay (600ms).
  - Creates a new user record:
    ```js
    const newUser = {
      id: generateId(), // Generated from current Timestamp and Random hex
      name: form.name.trim(),
      email: form.email.toLowerCase().trim(),
      password: form.password,
      role: 'user' // Every sign-up defaults to standard customer permissions
    };
    ```
  - Dispatches `registerUser(newUser)` to push the new user into the list of registered users in state and update `ecom_users` in localStorage.
  - Dispatches `login(newUser)` to log the user in immediately.
  - Dispatches `loadCartForUser(newUser.id)` to instantiate their shopping cart.
  - Redirects the user to the homepage (`/`).
