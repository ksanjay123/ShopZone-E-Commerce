// LocalStorage helpers
export const getUsers = () => {
  try { return JSON.parse(localStorage.getItem('ecom_users')) || []; }
  catch { return []; }
};

export const getUserByEmail = (email) => getUsers().find(u => u.email === email);

export const getProducts = () => {
  try { return JSON.parse(localStorage.getItem('ecom_products')) || []; }
  catch { return []; }
};

export const getOrders = () => {
  try { return JSON.parse(localStorage.getItem('ecom_orders')) || []; }
  catch { return []; }
};

export const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export const CATEGORIES = ['All', 'Electronics', 'Footwear', 'Accessories', 'Bags', 'Clothing', 'Home & Kitchen', 'Sports'];

export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'];

export const TRACKING_STEPS = ['Order Placed', 'Order Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
