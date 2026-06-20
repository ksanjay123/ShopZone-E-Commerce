import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Badge, Menu, MenuItem,
  Box, Button, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, Avatar
} from '@mui/material';
import {
  Dashboard, Inventory, ShoppingBag, People, Logout, Menu as MenuIcon,
  Notifications, Store
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const DRAWER_WIDTH = 240;

const navItems = [
  { label: 'Dashboard', icon: <Dashboard />, path: '/admin' },
  { label: 'Products', icon: <Store />, path: '/admin/products' },
  { label: 'Inventory', icon: <Inventory />, path: '/admin/inventory' },
  { label: 'Orders', icon: <ShoppingBag />, path: '/admin/orders' },
  { label: 'Users', icon: <People />, path: '/admin/users' },
];

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: 'linear-gradient(135deg, #1e1e2e 0%, #2d2d44 100%)' }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setDrawerOpen(!drawerOpen)} sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, color: '#f97316' }}>
            🛍️ ShopZone Admin
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ bgcolor: '#f97316', width: 34, height: 34, fontSize: 14 }}>
              {user?.name?.[0]?.toUpperCase()}
            </Avatar>
            <Typography variant="body2" sx={{ mr: 1 }}>{user?.name}</Typography>
            <IconButton color="inherit" onClick={handleLogout} title="Logout">
              <Logout />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH, background: '#1e1e2e', color: '#fff', mt: '64px' } }}
      >
        <List sx={{ pt: 2 }}>
          {navItems.map((item) => (
            <ListItem
              button
              key={item.label}
              onClick={() => { navigate(item.path); setDrawerOpen(false); }}
              sx={{
                mb: 0.5, mx: 1, borderRadius: 2,
                bgcolor: location.pathname === item.path ? 'rgba(249,115,22,0.2)' : 'transparent',
                color: location.pathname === item.path ? '#f97316' : '#ccc',
                '&:hover': { bgcolor: 'rgba(249,115,22,0.1)', color: '#f97316' },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mt: 'auto' }} />
        <List>
          <ListItem button onClick={handleLogout} sx={{ color: '#ef4444', mx: 1, borderRadius: 2, '&:hover': { bgcolor: 'rgba(239,68,68,0.1)' } }}>
            <ListItemIcon sx={{ color: '#ef4444', minWidth: 36 }}><Logout /></ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};

export default AdminNavbar;
