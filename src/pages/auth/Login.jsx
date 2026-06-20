import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { loadCartForUser } from '../../store/slices/cartSlice';
import { getUserByEmail } from '../../utils/helpers';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const user = getUserByEmail(form.email.toLowerCase().trim());
    if (!user || user.password !== form.password) {
      setError('Invalid email or password.');
      setLoading(false);
      return;
    }
    dispatch(login(user));
    dispatch(loadCartForUser(user.id));
    navigate(user.role === 'admin' ? '/admin' : '/');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)', display: 'flex', alignItems: 'center' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={5}>
            <div className="text-center mb-4">
              <h1 style={{ color: '#f97316', fontWeight: 800, fontSize: '2rem' }}>🛍️ ShopZone</h1>
              <p style={{ color: '#9ca3af' }}>Sign in to continue shopping</p>
            </div>
            <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderRadius: '16px' }}>
              <Card.Body className="p-4">
                <h4 className="text-white mb-4 fw-bold">Welcome Back</h4>
                {error && <Alert variant="danger" className="py-2">{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label style={{ color: '#d1d5db' }}>Email Address</Form.Label>
                    <Form.Control
                      type="email" placeholder="you@example.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                      style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '8px' }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label style={{ color: '#d1d5db' }}>Password</Form.Label>
                    <Form.Control
                      type="password" placeholder="••••••••"
                      value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                      required
                      style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', borderRadius: '8px' }}
                    />
                  </Form.Group>
                  <Button type="submit" style={{ width: '100%', background: '#f97316', border: 'none', borderRadius: '8px', padding: '10px', fontWeight: 600 }} disabled={loading}>
                    {loading ? 'Signing in…' : 'Sign In'}
                  </Button>
                </Form>
                <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
                <div style={{ background: 'rgba(249,115,22,0.1)', borderRadius: '8px', padding: '12px', marginBottom: '16px' }}>
                  <p style={{ color: '#f97316', fontSize: '0.8rem', margin: 0, fontWeight: 600 }}>Demo Credentials</p>
                  <p style={{ color: '#9ca3af', fontSize: '0.78rem', margin: '4px 0 0' }}>Admin: admin@shop.com / admin123</p>
                  <p style={{ color: '#9ca3af', fontSize: '0.78rem', margin: '2px 0 0' }}>Register as a user to get user access</p>
                </div>
                <p className="text-center mb-0" style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
                  Don't have an account?{' '}
                  <Link to="/register" style={{ color: '#f97316', textDecoration: 'none', fontWeight: 600 }}>Register</Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
