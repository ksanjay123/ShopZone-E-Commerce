import React, { useState } from 'react';
import {
  Box, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Avatar, TextField, InputAdornment,
  IconButton, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions, Button
} from '@mui/material';
import { Search, Delete } from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { deleteUser } from '../../store/slices/usersSlice';
import AdminNavbar from '../../components/admin/AdminNavbar';

const AdminUsers = () => {
  const dispatch = useDispatch();
  const users = useSelector(state => state.users.items);
  const orders = useSelector(state => state.orders.items);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  const getUserOrders = (userId) => orders.filter(o => o.userId === userId);

  const inputSx = { '& .MuiOutlinedInput-root': { background: 'rgba(255,255,255,0.06)', color: '#fff', '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' }, '&:hover fieldset': { borderColor: '#f97316' }, '&.Mui-focused fieldset': { borderColor: '#f97316' } } };

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
    setDeleteConfirm(null);
  };

  return (
    <Box sx={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <AdminNavbar />
      <Box sx={{ pt: 10, px: { xs: 2, md: 4 }, pb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#e5e7eb', mb: 0.5 }}>Users</Typography>
        <Typography variant="body2" sx={{ color: '#6b7280', mb: 4 }}>
          {users.filter(u => u.role === 'user').length} customers · {users.filter(u => u.role === 'admin').length} admins
        </Typography>

        <TextField placeholder="Search users…" value={search} onChange={e => setSearch(e.target.value)} size="small" fullWidth
          InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ color: '#6b7280' }} /></InputAdornment> }}
          sx={{ ...inputSx, mb: 3, maxWidth: 400 }} />

        <TableContainer sx={{ background: 'rgba(255,255,255,0.03)', borderRadius: 3, border: '1px solid rgba(255,255,255,0.08)' }}>
          <Table>
            <TableHead>
              <TableRow>
                {['User', 'Email', 'Role', 'Orders', 'Member Since', 'Actions'].map(h => (
                  <TableCell key={h} sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map(user => {
                const userOrders = getUserOrders(user.id);
                return (
                  <TableRow key={user.id} sx={{ '&:hover': { background: 'rgba(255,255,255,0.03)' } }}>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: user.role === 'admin' ? '#f97316' : '#6366f1', width: 36, height: 36, fontSize: '0.9rem', fontWeight: 700 }}>
                          {user.name?.[0]?.toUpperCase()}
                        </Avatar>
                        <Typography sx={{ color: '#e5e7eb', fontWeight: 600, fontSize: '0.88rem' }}>{user.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: '#9ca3af', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>{user.email}</TableCell>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <Chip label={user.role} size="small"
                        sx={{ background: user.role === 'admin' ? 'rgba(249,115,22,0.2)' : 'rgba(99,102,241,0.2)', color: user.role === 'admin' ? '#f97316' : '#a5b4fc', fontWeight: 600, fontSize: '0.72rem' }} />
                    </TableCell>
                    <TableCell sx={{ color: '#e5e7eb', borderBottom: '1px solid rgba(255,255,255,0.05)', fontWeight: 600 }}>{userOrders.length}</TableCell>
                    <TableCell sx={{ color: '#6b7280', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.82rem' }}>
                      {new Date(parseInt(user.id.split('-')[0], 36) || Date.now()).toLocaleDateString('en-IN')}
                    </TableCell>
                    <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      {user.role !== 'admin' && (
                        <Tooltip title="Delete User">
                          <IconButton size="small" onClick={() => setDeleteConfirm(user.id)} sx={{ color: '#ef4444' }}>
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Delete Confirm */}
        <Dialog open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} PaperProps={{ style: { backgroundColor: '#1e1e2e', color: '#fff', borderRadius: '12px' } }}>
          <DialogTitle sx={{ color: '#ef4444' }}>Delete User?</DialogTitle>
          <DialogContent><Typography sx={{ color: '#9ca3af' }}>This will permanently delete the user account.</Typography></DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDeleteConfirm(null)} sx={{ color: '#9ca3af' }}>Cancel</Button>
            <Button onClick={() => handleDelete(deleteConfirm)} variant="contained" color="error" sx={{ borderRadius: 2, fontWeight: 700 }}>Delete</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default AdminUsers;
