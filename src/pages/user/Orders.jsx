import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { formatPrice } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';

const STATUS_COLORS = {
  Pending: 'warning', Confirmed: 'info', Processing: 'primary',
  Shipped: 'secondary', 'Out for Delivery': 'warning', Delivered: 'success', Cancelled: 'danger'
};

const Orders = () => {
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const allOrders = useSelector(state => state.orders.items);
  const orders = allOrders.filter(o => o.userId === user?.id).sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));

  if (!user) return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <div className="text-center py-5">
        <h4 style={{ color: '#9ca3af' }}>Please login to view your orders</h4>
        <Button onClick={() => navigate('/login')} style={{ background: '#f97316', border: 'none', marginTop: 16, borderRadius: 8 }}>Login</Button>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-5">
        <h2 className="fw-bold mb-1" style={{ color: '#e5e7eb' }}>📦 My Orders</h2>
        <p style={{ color: '#6b7280' }}>{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        {orders.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '5rem' }}>📦</div>
            <h4 style={{ color: '#9ca3af', marginTop: 16 }}>No orders yet</h4>
            <Button onClick={() => navigate('/products')} style={{ background: '#f97316', border: 'none', borderRadius: '10px', padding: '12px 30px', marginTop: 16, fontWeight: 600 }}>Start Shopping</Button>
          </div>
        ) : (
          orders.map(order => (
            <Card key={order.id} className="mb-4" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
              <Card.Body className="p-4">
                <Row className="align-items-start mb-3">
                  <Col>
                    <div style={{ color: '#f97316', fontWeight: 700, fontSize: '0.95rem' }}>{order.id}</div>
                    <div style={{ color: '#6b7280', fontSize: '0.82rem' }}>Placed: {new Date(order.placedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </Col>
                  <Col xs="auto" className="text-end">
                    <Badge bg={STATUS_COLORS[order.status] || 'secondary'} className="px-3 py-2 mb-2">{order.status}</Badge>
                    <div style={{ color: '#f97316', fontWeight: 700 }}>{formatPrice(order.total)}</div>
                  </Col>
                </Row>
                <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '12px' }}>
                  {order.items.map(item => (
                    <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '8px 12px', minWidth: 'max-content' }}>
                      <img src={item.image} alt={item.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: '6px' }} />
                      <div>
                        <div style={{ color: '#e5e7eb', fontSize: '0.82rem', fontWeight: 600 }}>{item.name}</div>
                        <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>Qty: {item.quantity} • {formatPrice(item.price)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ color: '#6b7280', fontSize: '0.82rem', marginBottom: '12px' }}>
                  📍 {order.shippingAddress?.address}, {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
                </div>
                {order.estimatedDelivery && order.status !== 'Cancelled' && (
                  <div style={{ color: '#10b981', fontSize: '0.82rem', marginBottom: '12px' }}>📅 Est. Delivery: {order.estimatedDelivery}</div>
                )}
                <Button size="sm" onClick={() => navigate(`/orders/${order.id}/track`)}
                  style={{ background: '#f97316', border: 'none', borderRadius: '8px', fontWeight: 600 }}>
                  Track Order
                </Button>
              </Card.Body>
            </Card>
          ))
        )}
      </Container>
    </div>
  );
};

export default Orders;
