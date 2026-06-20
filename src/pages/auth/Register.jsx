import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { registerUser } from '../../store/slices/usersSlice';
import { loadCartForUser } from '../../store/slices/cartSlice';
import { getUserByEmail, generateId } from '../../utils/helpers';
import 'bootstrap/dist/css/bootstrap.min.css';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (getUserByEmail(form.email.toLowerCase().trim())) { setError('Email already registered.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const newUser = { id: generateId(), name: form.name.trim(), email: form.email.toLowerCase().trim(), password: form.password, role: 'user' };
    dispatch(registerUser(newUser));
    dispatch(login(newUser));
    dispatch(loadCartForUser(newUser.id));
    navigate('/');
  };

  const inputStyle = { background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '8px' };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)', display: 'flex', alignItems: 'center', padding: '20px 0' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={5}>
            <div className="text-center mb-4">
              <h1 style={{ color: '#f97316', fontWeight: 800, fontSize: '2rem' }}>🛍️ ShopZone</h1>
              <p style={{ color: '#9ca3af' }}>Create your account and start shopping</p>
            </div>
            <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderRadius: '16px' }}>
              <Card.Body className="p-4">
                <h4 className="text-white mb-4 fw-bold">Create Account</h4>
                {error && <Alert variant="danger" className="py-2">{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: '#d1d5db' }}>Full Name</Form.Label>
                    <Form.Control type="text" placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required style={inputStyle} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: '#d1d5db' }}>Email Address</Form.Label>
                    <Form.Control type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required style={inputStyle} />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: '#d1d5db' }}>Password</Form.Label>
                    <Form.Control type="password" placeholder="Min. 6 characters" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required style={inputStyle} />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: '#d1d5db' }}>Confirm Password</Form.Label>
                    <Form.Control type="password" placeholder="••••••••" value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} required style={inputStyle} />
                  </Form.Group>
                  <Button type="submit" style={{ width: '100%', background: '#f97316', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: 600 }} disabled={loading}>
                    {loading ? 'Creating Account…' : 'Create Account'}
                  </Button>
                </Form>
                <p className="text-center mt-3 mb-0" style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
                  Already have an account?{' '}
                  <Link to="/login" style={{ color: '#f97316', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;
