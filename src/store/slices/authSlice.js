import { createSlice } from '@reduxjs/toolkit';

const getInitialAuth = () => {
  try {
    const data = localStorage.getItem('ecom_auth');
    return data ? JSON.parse(data) : { user: null, isAuthenticated: false };
  } catch {
    return { user: null, isAuthenticated: false };
  }
};

const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialAuth(),
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('ecom_auth', JSON.stringify({ user: action.payload, isAuthenticated: true }));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('ecom_auth');
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('ecom_auth', JSON.stringify({ user: state.user, isAuthenticated: true }));
    },
  },
});

export const { login, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
