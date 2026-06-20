import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Badge } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { updateUser } from '../../store/slices/authSlice';
import { formatPrice } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';
import { getUsers } from '../../utils/helpers';

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const orders = useSelector(state => state.orders.items).filter(o => o.userId === user?.id);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [success, setSuccess] = useState(false);

  const totalSpent = orders.reduce((s, o) => s + o.total, 0);
  const inputStyle = { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: '8px' };

  const handleSave = () => {
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], name: form.name, email: form.email };
      localStorage.setItem('ecom_users', JSON.stringify(users));
    }
    dispatch(updateUser({ name: form.name, email: form.email }));
    setEditing(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const recommendations = useSelector(state => state.products.items)
    .filter(p => orders.some(o => o.items.some(i => i.category === p.category)))
    .slice(0, 4);

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-5">
        <Row className="g-4">
          <Col md={4}>
            <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', textAlign: 'center' }}>
              <Card.Body className="p-4">
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #f97316, #ea580c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800, margin: '0 auto 16px', color: '#fff' }}>
                  {user?.name?.[0]?.toUpperCase()}
                </div>
                <h5 style={{ color: '#e5e7eb', fontWeight: 700 }}>{user?.name}</h5>
                <p style={{ color: '#6b7280', fontSize: '0.85rem' }}>{user?.email}</p>
                <Badge bg="warning" text="dark" className="px-3 py-2">{user?.role === 'admin' ? '👑 Admin' : '👤 Customer'}</Badge>
                <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
                <Row className="text-center">
                  <Col><div style={{ color: '#f97316', fontWeight: 800, fontSize: '1.4rem' }}>{orders.length}</div><div style={{ color: '#6b7280', fontSize: '0.78rem' }}>Orders</div></Col>
                  <Col><div style={{ color: '#f97316', fontWeight: 800, fontSize: '1.1rem' }}>{formatPrice(totalSpent)}</div><div style={{ color: '#6b7280', fontSize: '0.78rem' }}>Spent</div></Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>

          <Col md={8}>
            {success && <Alert variant="success" className="mb-3 py-2">✅ Profile updated successfully!</Alert>}
            <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', marginBottom: '24px' }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-bold mb-0" style={{ color: '#e5e7eb' }}>Personal Information</h5>
                  <Button size="sm" onClick={() => setEditing(!editing)} style={{ background: editing ? '#6b7280' : '#f97316', border: 'none', borderRadius: '8px' }}>
                    {editing ? 'Cancel' : '✏️ Edit'}
                  </Button>
                </div>
                {editing ? (
                  <>
                    <Form.Group className="mb-3"><Form.Label style={{ color: '#9ca3af' }}>Full Name</Form.Label>
                      <Form.Control value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} />
                    </Form.Group>
                    <Form.Group className="mb-4"><Form.Label style={{ color: '#9ca3af' }}>Email</Form.Label>
                      <Form.Control type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={inputStyle} />
                    </Form.Group>
                    <Button onClick={handleSave} style={{ background: '#f97316', border: 'none', borderRadius: '8px', fontWeight: 600 }}>Save Changes</Button>
                  </>
                ) : (
                  <Row>
                    <Col md={6}><div style={{ color: '#6b7280', fontSize: '0.82rem' }}>Full Name</div><div style={{ color: '#e5e7eb', fontWeight: 600, marginBottom: 12 }}>{user?.name}</div></Col>
                    <Col md={6}><div style={{ color: '#6b7280', fontSize: '0.82rem' }}>Email</div><div style={{ color: '#e5e7eb', fontWeight: 600, marginBottom: 12 }}>{user?.email}</div></Col>
                    <Col md={6}><div style={{ color: '#6b7280', fontSize: '0.82rem' }}>Account Type</div><div style={{ color: '#e5e7eb', fontWeight: 600 }}>{user?.role}</div></Col>
                  </Row>
                )}
              </Card.Body>
            </Card>

            {/* Personalized Recommendations */}
            {recommendations.length > 0 && (
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-3" style={{ color: '#e5e7eb' }}>✨ Recommended for You</h5>
                  <Row xs={2} md={4} className="g-3">
                    {recommendations.map(p => (
                      <Col key={p.id}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer' }}>
                          <img src={p.image} alt={p.name} style={{ width: '100%', height: '100px', objectFit: 'cover' }} />
                          <div className="p-2">
                            <div style={{ color: '#e5e7eb', fontSize: '0.78rem', fontWeight: 600 }}>{p.name}</div>
                            <div style={{ color: '#f97316', fontWeight: 700, fontSize: '0.85rem' }}>{formatPrice(p.price)}</div>
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Card.Body>
              </Card>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;
