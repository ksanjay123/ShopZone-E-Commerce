import React, { useState } from 'react';
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Select, MenuItem, TextField,
  InputAdornment, Collapse, IconButton, Grid
} from '@mui/material';
import { Search, KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { updateOrderStatus } from '../../store/slices/ordersSlice';
import { formatPrice, ORDER_STATUSES } from '../../utils/helpers';
import AdminNavbar from '../../components/admin/AdminNavbar';

const STATUS_COLORS = {
  Pending: 'warning', Confirmed: 'info', Processing: 'primary',
  Shipped: 'default', 'Out for Delivery': 'warning', Delivered: 'success', Cancelled: 'error'
};

const OrderRow = ({ order }) => {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  return (
    <>
      <TableRow sx={{ '&:hover': { background: 'rgba(255,255,255,0.03)' } }}>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#f97316', fontWeight: 700, fontSize: '0.82rem' }}>{order.id}</TableCell>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#e5e7eb', fontSize: '0.85rem' }}>
          <div>{order.userName}</div>
          <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>{order.userEmail}</div>
        </TableCell>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#e5e7eb', fontSize: '0.82rem' }}>{order.items?.length} item(s)</TableCell>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#f97316', fontWeight: 700 }}>{formatPrice(order.total)}</TableCell>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Select value={order.status} size="small"
            onChange={e => dispatch(updateOrderStatus({ id: order.id, status: e.target.value }))}
            sx={{ color: '#e5e7eb', fontSize: '0.8rem', background: 'rgba(255,255,255,0.06)', borderRadius: 1.5, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.15)' }, '& .MuiSelect-icon': { color: '#9ca3af' } }}
            MenuProps={{ PaperProps: { sx: { background: '#1e1e2e', color: '#e5e7eb' } } }}>
            {ORDER_STATUSES.map(s => <MenuItem key={s} value={s} sx={{ fontSize: '0.82rem' }}>{s}</MenuItem>)}
          </Select>
        </TableCell>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: '#6b7280', fontSize: '0.78rem' }}>
          {new Date(order.placedAt).toLocaleDateString('en-IN')}
        </TableCell>
        <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <IconButton size="small" onClick={() => setOpen(!open)} sx={{ color: '#9ca3af' }}>
            {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
          </IconButton>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={7} sx={{ py: 0, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ py: 2, px: 1 }}>
              <Typography sx={{ color: '#9ca3af', fontSize: '0.8rem', mb: 1.5, fontWeight: 600 }}>ORDER ITEMS</Typography>
              <Grid container spacing={1.5}>
                {order.items?.map(item => (
                  <Grid item xs={12} sm={6} md={4} key={item.id}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, background: 'rgba(255,255,255,0.04)', borderRadius: 2, p: 1.5 }}>
                      <img src={item.image} alt={item.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 6 }} />
                      <Box>
                        <Typography sx={{ color: '#e5e7eb', fontSize: '0.82rem', fontWeight: 600 }}>{item.name}</Typography>
                        <Typography sx={{ color: '#6b7280', fontSize: '0.75rem' }}>Qty: {item.quantity} × {formatPrice(item.price)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Box sx={{ mt: 2, p: 1.5, background: 'rgba(255,255,255,0.03)', borderRadius: 2 }}>
                <Typography sx={{ color: '#6b7280', fontSize: '0.78rem' }}>📍 {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}</Typography>
              </Box>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const AdminOrders = () => {
  const orders = useSelector(state => state.orders.items);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = orders
    .filter(o => filterStatus === 'All' || o.status === filterStatus)
    .filter(o => o.id.includes(search) || o.userName?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));

  const inputSx = { '& .MuiOutlinedInput-root': { background: 'rgba(255,255,255,0.06)', color: '#fff', '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' }, '&:hover fieldset': { borderColor: '#f97316' }, '&.Mui-focused fieldset': { borderColor: '#f97316' } }, '& .MuiInputLabel-root': { color: '#9ca3af' } };

  return (
    <Box sx={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <AdminNavbar />
      <Box sx={{ pt: 10, px: { xs: 2, md: 4 }, pb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#e5e7eb', mb: 0.5 }}>Orders</Typography>
        <Typography variant="body2" sx={{ color: '#6b7280', mb: 4 }}>{orders.length} total orders</Typography>

        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <TextField placeholder="Search by order ID or customer…" value={search} onChange={e => setSearch(e.target.value)} size="small"
            InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: '#6b7280' }} /></InputAdornment> }}
            sx={{ ...inputSx, flex: 1, maxWidth: 360 }} />
          <Select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} size="small" displayEmpty
            sx={{ color: '#e5e7eb', background: 'rgba(255,255,255,0.06)', borderRadius: 1.5, minWidth: 180, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.15)' }, '& .MuiSelect-icon': { color: '#9ca3af' } }}
            MenuProps={{ PaperProps: { sx: { background: '#1e1e2e', color: '#e5e7eb' } } }}>
            <MenuItem value="All">All Statuses</MenuItem>
            {ORDER_STATUSES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </Select>
        </Box>

        <TableContainer sx={{ background: 'rgba(255,255,255,0.03)', borderRadius: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date', ''].map((h, i) => (
                  <TableCell key={i} sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', color: '#6b7280', py: 6 }}>No orders found</TableCell></TableRow>
              ) : filtered.map(order => <OrderRow key={order.id} order={order} />)}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default AdminOrders;
