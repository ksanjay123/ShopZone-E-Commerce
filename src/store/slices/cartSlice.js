import { createSlice } from '@reduxjs/toolkit';

const loadCart = (userId) => {
  try {
    const data = localStorage.getItem(`ecom_cart_${userId}`);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
};

const saveCart = (userId, items) => {
  localStorage.setItem(`ecom_cart_${userId}`, JSON.stringify(items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], userId: null },
  reducers: {
    loadCartForUser: (state, action) => {
      state.userId = action.payload;
      state.items = loadCart(action.payload);
    },
    addToCart: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity || 1;
      } else {
        state.items.push({ ...action.payload, quantity: action.payload.quantity || 1 });
      }
      saveCart(state.userId, state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      saveCart(state.userId, state.items);
    },
    updateQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.quantity = action.payload.quantity;
      saveCart(state.userId, state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveCart(state.userId, []);
    },
  },
});

export const { loadCartForUser, addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
