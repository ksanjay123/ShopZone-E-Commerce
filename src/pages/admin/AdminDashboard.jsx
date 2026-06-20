import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Chip, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, LinearProgress
} from '@mui/material';
import {
  ShoppingBag, People, Inventory, AttachMoney, TrendingUp
} from '@mui/icons-material';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import AdminNavbar from '../../components/admin/AdminNavbar';
import { formatPrice } from '../../utils/helpers';

const STATUS_COLORS = {
  Pending: 'warning', Confirmed: 'info', Processing: 'primary',
  Shipped: 'default', 'Out for Delivery': 'warning', Delivered: 'success', Cancelled: 'error'
};

const StatCard = ({ icon, label, value, color, sub }) => (
  <Card sx={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 3, color: '#fff' }}>
    <CardContent>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="body2" sx={{ color: '#9ca3af', mb: 0.5 }}>{label}</Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#e5e7eb' }}>{value}</Typography>
          {sub && <Typography variant="caption" sx={{ color: '#6b7280' }}>{sub}</Typography>}
        </Box>
        <Avatar sx={{ bgcolor: color, width: 48, height: 48 }}>{icon}</Avatar>
      </Box>
    </CardContent>
  </Card>
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const products = useSelector(state => state.products.items);
  const orders = useSelector(state => state.orders.items);
  const users = useSelector(state => state.users.items);

  const totalRevenue = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  const recentOrders = [...orders].sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt)).slice(0, 6);
  const lowStock = products.filter(p => p.stock <= 10);
  const topProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <Box sx={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <AdminNavbar />
      <Box sx={{ pt: 10, px: { xs: 2, md: 4 }, pb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#e5e7eb', mb: 0.5 }}>Dashboard</Typography>
        <Typography variant="body2" sx={{ color: '#6b7280', mb: 4 }}>Welcome back! Here's what's happening.</Typography>

        {/* Stat Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<AttachMoney />} label="Total Revenue" value={formatPrice(totalRevenue)} color="#f97316" sub={`${orders.filter(o => o.status !== 'Cancelled').length} completed orders`} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<ShoppingBag />} label="Total Orders" value={orders.length} color="#6366f1" sub={`${orders.filter(o => o.status === 'Pending').length} pending`} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<Inventory />} label="Products" value={products.length} color="#10b981" sub={`${lowStock.length} low stock`} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard icon={<People />} label="Customers" value={users.filter(u => u.role === 'user').length} color="#ec4899" sub="Registered users" />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Recent Orders */}
          <Grid item xs={12} md={8}>
            <Card sx={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#e5e7eb', mb: 2 }}>Recent Orders</Typography>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        {['Order ID', 'Customer', 'Total', 'Status', 'Date'].map(h => (
                          <TableCell key={h} sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 600, fontSize: '0.78rem' }}>{h}</TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentOrders.map(order => (
                        <TableRow key={order.id} sx={{ cursor: 'pointer', '&:hover': { background: 'rgba(255,255,255,0.04)' } }} onClick={() => navigate('/admin/orders')}>
                          <TableCell sx={{ color: '#f97316', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', fontWeight: 600 }}>{order.id}</TableCell>
                          <TableCell sx={{ color: '#e5e7eb', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem' }}>{order.userName}</TableCell>
                          <TableCell sx={{ color: '#e5e7eb', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', fontWeight: 600 }}>{formatPrice(order.total)}</TableCell>
                          <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                            <Chip label={order.status} color={STATUS_COLORS[order.status] || 'default'} size="small" sx={{ fontSize: '0.7rem', height: 22 }} />
                          </TableCell>
                          <TableCell sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.78rem' }}>
                            {new Date(order.placedAt).toLocaleDateString('en-IN')}
                          </TableCell>
                        </TableRow>
                      ))}
                      {recentOrders.length === 0 && (
                        <TableRow><TableCell colSpan={5} sx={{ textAlign: 'center', color: '#6b7280', py: 4 }}>No orders yet</TableCell></TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </Grid>

          {/* Top Products */}
          <Grid item xs={12} md={4}>
            <Card sx={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#e5e7eb', mb: 2 }}>Top Rated Products</Typography>
                {topProducts.map((p, i) => (
                  <Box key={p.id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                    <Typography sx={{ color: '#f97316', fontWeight: 800, minWidth: 20, fontSize: '0.9rem' }}>#{i + 1}</Typography>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: '#e5e7eb', fontSize: '0.82rem', fontWeight: 600, mb: 0.3 }}>{p.name}</Typography>
                      <LinearProgress variant="determinate" value={(p.rating / 5) * 100}
                        sx={{ height: 4, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: '#f97316' } }} />
                    </Box>
                    <Typography sx={{ color: '#fbbf24', fontSize: '0.8rem', fontWeight: 600 }}>★{p.rating}</Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Low Stock Alert */}
            {lowStock.length > 0 && (
              <Card sx={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 3, mt: 3 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#ef4444', mb: 2 }}>⚠️ Low Stock Alert</Typography>
                  {lowStock.slice(0, 4).map(p => (
                    <Box key={p.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography sx={{ color: '#e5e7eb', fontSize: '0.82rem' }}>{p.name}</Typography>
                      <Chip label={`${p.stock} left`} color="error" size="small" sx={{ fontSize: '0.7rem', height: 20 }} />
                    </Box>
                  ))}
                </CardContent>
              </Card>
            )}
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
