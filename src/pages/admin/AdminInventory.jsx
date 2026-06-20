import React, { useState } from 'react';
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Avatar, LinearProgress, TextField,
  InputAdornment, Card, Grid
} from '@mui/material';
import { Search, Warning } from '@mui/icons-material';
import { useSelector } from 'react-redux';
import AdminNavbar from '../../components/admin/AdminNavbar';
import { formatPrice } from '../../utils/helpers';

const AdminInventory = () => {
  const products = useSelector(state => state.products.items);
  const [search, setSearch] = useState('');

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = products.filter(p => p.stock <= 10);
  const outOfStock = products.filter(p => p.stock === 0);
  const totalStock = products.reduce((s, p) => s + p.stock, 0);

  const inputSx = { '& .MuiOutlinedInput-root': { background: 'rgba(255,255,255,0.06)', color: '#fff', '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' }, '&:hover fieldset': { borderColor: '#f97316' }, '&.Mui-focused fieldset': { borderColor: '#f97316' } }, '& .MuiInputLabel-root': { color: '#9ca3af' } };

  const cardSx = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 3, p: 2.5, color: '#fff' };

  return (
    <Box sx={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <AdminNavbar />
      <Box sx={{ pt: 10, px: { xs: 2, md: 4 }, pb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#e5e7eb', mb: 0.5 }}>Inventory</Typography>
        <Typography variant="body2" sx={{ color: '#6b7280', mb: 4 }}>Monitor stock levels across all products</Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Products', value: products.length, color: '#6366f1', sub: 'In catalog' },
            { label: 'Total Stock', value: totalStock, color: '#10b981', sub: 'Units available' },
            { label: 'Low Stock', value: lowStock.length, color: '#f59e0b', sub: '≤10 units left' },
            { label: 'Out of Stock', value: outOfStock.length, color: '#ef4444', sub: 'Need restock' },
          ].map(({ label, value, color, sub }) => (
            <Grid item xs={12} sm={6} md={3} key={label}>
              <Box sx={cardSx}>
                <Typography variant="body2" sx={{ color: '#9ca3af', mb: 0.5 }}>{label}</Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, color }}>{value}</Typography>
                <Typography variant="caption" sx={{ color: '#6b7280' }}>{sub}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <TextField placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} size="small" fullWidth
          InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: '#6b7280' }} /></InputAdornment> }}
          sx={{ ...inputSx, mb: 3, maxWidth: 400 }} />

        <TableContainer sx={{ background: 'rgba(255,255,255,0.03)', borderRadius: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Product', 'Category', 'Price', 'Stock Level', 'Status'].map(h => (
                  <TableCell key={h} sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map(p => {
                const pct = Math.min((p.stock / 100) * 100, 100);
                const stockColor = p.stock === 0 ? 'error' : p.stock <= 5 ? 'error' : p.stock <= 15 ? 'warning' : 'success';
                const stockLabel = p.stock === 0 ? 'Out of Stock' : p.stock <= 10 ? 'Low Stock' : 'In Stock';
                return (
                  <TableRow key={p.id} sx={{ '&:hover': { background: 'rgba(255,255,255,0.03)' } }}>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        {p.stock <= 10 && <Warning sx={{ color: '#f59e0b', fontSize: 16 }} />}
                        <Avatar src={p.image} variant="rounded" sx={{ width: 40, height: 40 }} />
                        <Typography sx={{ color: '#e5e7eb', fontWeight: 600, fontSize: '0.88rem' }}>{p.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <Chip label={p.category} size="small" sx={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', fontSize: '0.72rem' }} />
                    </TableCell>
                    <TableCell sx={{ color: '#f97316', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{formatPrice(p.price)}</TableCell>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)', minWidth: 180 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <LinearProgress variant="determinate" value={pct}
                          sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.1)',
                            '& .MuiLinearProgress-bar': { bgcolor: p.stock === 0 ? '#ef4444' : p.stock <= 10 ? '#f59e0b' : '#10b981' } }} />
                        <Typography sx={{ color: '#e5e7eb', fontSize: '0.82rem', fontWeight: 600, minWidth: 28 }}>{p.stock}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <Chip label={stockLabel} color={stockColor} size="small" sx={{ fontSize: '0.72rem' }} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default AdminInventory;
