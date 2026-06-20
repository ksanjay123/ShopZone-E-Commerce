import { createSlice } from '@reduxjs/toolkit';

const SEED_ADMIN = { id: 'admin-1', name: 'Admin', email: 'admin@shop.com', password: 'admin123', role: 'admin' };

const loadUsers = () => {
  try {
    const data = localStorage.getItem('ecom_users');
    if (data) return JSON.parse(data);
    const initial = [SEED_ADMIN];
    localStorage.setItem('ecom_users', JSON.stringify(initial));
    return initial;
  } catch { return [SEED_ADMIN]; }
};

const saveUsers = (users) => localStorage.setItem('ecom_users', JSON.stringify(users));

const usersSlice = createSlice({
  name: 'users',
  initialState: { items: loadUsers() },
  reducers: {
    registerUser: (state, action) => {
      state.items.push(action.payload);
      saveUsers(state.items);
    },
    refreshUsers: (state) => {
      state.items = loadUsers();
    },
    deleteUser: (state, action) => {
      state.items = state.items.filter(u => u.id !== action.payload);
      saveUsers(state.items);
    },
  },
});

export const { registerUser, refreshUsers, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
