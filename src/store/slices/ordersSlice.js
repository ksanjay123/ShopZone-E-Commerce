import { createSlice } from '@reduxjs/toolkit';

const loadOrders = () => {
  try {
    const data = localStorage.getItem('ecom_orders');
    return data ? JSON.parse(data) : [];
  } catch { return []; }
};

const saveOrders = (orders) => localStorage.setItem('ecom_orders', JSON.stringify(orders));

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { items: loadOrders() },
  reducers: {
    placeOrder: (state, action) => {
      state.items.push(action.payload);
      saveOrders(state.items);
    },
    updateOrderStatus: (state, action) => {
      const order = state.items.find(o => o.id === action.payload.id);
      if (order) order.status = action.payload.status;
      saveOrders(state.items);
    },
    refreshOrders: (state) => {
      state.items = loadOrders();
    },
  },
});

export const { placeOrder, updateOrderStatus, refreshOrders } = ordersSlice.actions;
export default ordersSlice.reducer;
