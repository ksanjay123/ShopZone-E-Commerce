import React, { useState } from 'react';
import {
  Box, Typography, Button, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, Chip, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, MenuItem, Avatar, Tooltip, InputAdornment
} from '@mui/material';
import { Add, Edit, Delete, Search } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { addProduct, updateProduct, deleteProduct } from '../../store/slices/productsSlice';
import { generateId, CATEGORIES, formatPrice } from '../../utils/helpers';
import AdminNavbar from '../../components/admin/AdminNavbar';

const EMPTY_FORM = { name: '', price: '', category: 'Electronics', image: '', stock: '', description: '', rating: 4.0, reviews: 0 };

const AdminProducts = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  const handleOpen = (product = null) => {
    setEditing(product);
    setForm(product ? { ...product, price: String(product.price), stock: String(product.stock) } : EMPTY_FORM);
    setOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price || !form.stock) return;
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock), rating: Number(form.rating), reviews: Number(form.reviews) };
    if (editing) {
      dispatch(updateProduct(payload));
    } else {
      dispatch(addProduct({ ...payload, id: generateId() }));
    }
    setOpen(false);
  };

  const handleDelete = (id) => {
    dispatch(deleteProduct(id));
    setDeleteConfirm(null);
  };

  const inputSx = { '& .MuiOutlinedInput-root': { background: 'rgba(255,255,255,0.06)', color: '#fff', '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' }, '&:hover fieldset': { borderColor: '#f97316' }, '&.Mui-focused fieldset': { borderColor: '#f97316' } }, '& .MuiInputLabel-root': { color: '#9ca3af' }, '& .MuiInputLabel-root.Mui-focused': { color: '#f97316' }, '& .MuiSelect-icon': { color: '#9ca3af' } };
  const menuPaperSx = { PaperProps: { sx: { background: '#1e1e2e', color: '#e5e7eb' } } };

  return (
    <Box sx={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <AdminNavbar />
      <Box sx={{ pt: 10, px: { xs: 2, md: 4 }, pb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#e5e7eb' }}>Products</Typography>
            <Typography variant="body2" sx={{ color: '#6b7280' }}>{products.length} total products</Typography>
          </Box>
          <Button startIcon={<Add />} onClick={() => handleOpen()} variant="contained"
            sx={{ background: '#f97316', '&:hover': { background: '#ea580c' }, borderRadius: 2, fontWeight: 700 }}>
            Add Product
          </Button>
        </Box>

        <TextField placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} size="small" fullWidth
          InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: '#6b7280' }} /></InputAdornment> }}
          sx={{ ...inputSx, mb: 3, maxWidth: 400 }} />

        <TableContainer sx={{ background: 'rgba(255,255,255,0.03)', borderRadius: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
          <Table>
            <TableHead>
              <TableRow>
                {['Product', 'Category', 'Price', 'Stock', 'Rating', 'Actions'].map(h => (
                  <TableCell key={h} sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map(p => (
                <TableRow key={p.id} sx={{ '&:hover': { background: 'rgba(255,255,255,0.03)' } }}>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar src={p.image} variant="rounded" sx={{ width: 42, height: 42 }} />
                      <Typography sx={{ color: '#e5e7eb', fontWeight: 600, fontSize: '0.88rem' }}>{p.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip label={p.category} size="small" sx={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', fontSize: '0.72rem' }} />
                  </TableCell>
                  <TableCell sx={{ color: '#f97316', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{formatPrice(p.price)}</TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Chip label={p.stock} size="small" color={p.stock <= 5 ? 'error' : p.stock <= 15 ? 'warning' : 'success'} sx={{ fontSize: '0.72rem' }} />
                  </TableCell>
                  <TableCell sx={{ color: '#fbbf24', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>★ {p.rating}</TableCell>
                  <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <Tooltip title="Edit"><IconButton size="small" onClick={() => handleOpen(p)} sx={{ color: '#6366f1', mr: 0.5 }}><Edit fontSize="small" /></IconButton></Tooltip>
                    <Tooltip title="Delete"><IconButton size="small" onClick={() => setDeleteConfirm(p.id)} sx={{ color: '#ef4444' }}><Delete fontSize="small" /></IconButton></Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Add/Edit Dialog */}
        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth PaperProps={{ style: { backgroundColor: '#1e1e2e', color: '#fff', borderRadius: '12px' } }}>
          <DialogTitle sx={{ fontWeight: 700, color: '#e5e7eb', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {editing ? 'Edit Product' : 'Add New Product'}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField label="Product Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} fullWidth sx={inputSx} />
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField label="Price (₹)" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} fullWidth sx={inputSx} />
                <TextField label="Stock" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} fullWidth sx={inputSx} />
              </Box>
              <TextField label="Category" select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} fullWidth sx={inputSx} SelectProps={menuPaperSx}>
                {CATEGORIES.filter(c => c !== 'All').map(c => <MenuItem key={c} value={c} sx={{ color: '#e5e7eb' }}>{c}</MenuItem>)}
              </TextField>
              <TextField label="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} fullWidth sx={inputSx} />
              <TextField label="Description" multiline rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} fullWidth sx={inputSx} />
              <Box sx={{ display: 'flex', gap: 2 }}>
                <TextField label="Rating (0-5)" type="number" inputProps={{ min: 0, max: 5, step: 0.1 }} value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} fullWidth sx={inputSx} />
                <TextField label="Reviews Count" type="number" value={form.reviews} onChange={e => setForm({ ...form, reviews: e.target.value })} fullWidth sx={inputSx} />
              </Box>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <Button onClick={() => setOpen(false)} sx={{ color: '#9ca3af' }}>Cancel</Button>
            <Button onClick={handleSave} variant="contained" sx={{ background: '#f97316', '&:hover': { background: '#ea580c' }, fontWeight: 700, borderRadius: 2 }}>
              {editing ? 'Update' : 'Add Product'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirm */}
        <Dialog open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} PaperProps={{ style: { backgroundColor: '#1e1e2e', color: '#fff', borderRadius: '12px' } }}>
          <DialogTitle sx={{ color: '#ef4444' }}>Delete Product?</DialogTitle>
          <DialogContent><Typography sx={{ color: '#9ca3af' }}>This action cannot be undone.</Typography></DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDeleteConfirm(null)} sx={{ color: '#9ca3af' }}>Cancel</Button>
            <Button onClick={() => handleDelete(deleteConfirm)} variant="contained" color="error" sx={{ borderRadius: 2, fontWeight: 700 }}>Delete</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default AdminProducts;
