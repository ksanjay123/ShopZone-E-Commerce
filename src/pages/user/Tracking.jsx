import React from 'react';
import { Container, Card, Button, Row, Col, Badge } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { formatPrice, TRACKING_STEPS } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';

const STATUS_TO_STEP = {
  'Pending': 0, 'Confirmed': 1, 'Processing': 2,
  'Shipped': 3, 'Out for Delivery': 4, 'Delivered': 5, 'Cancelled': -1
};

const Tracking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const orders = useSelector(state => state.orders.items);
  const order = orders.find(o => o.id === id);

  if (!order) return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <div className="text-center py-5">
        <h4 style={{ color: '#9ca3af' }}>Order not found</h4>
        <Button onClick={() => navigate('/orders')} style={{ background: '#f97316', border: 'none', marginTop: 16, borderRadius: 8 }}>My Orders</Button>
      </div>
    </div>
  );

  const currentStep = STATUS_TO_STEP[order.status] ?? 0;
  const isCancelled = order.status === 'Cancelled';

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-5" style={{ maxWidth: '700px' }}>
        <Button variant="link" onClick={() => navigate('/orders')} style={{ color: '#f97316', textDecoration: 'none', padding: 0, marginBottom: 24 }}>← Back to Orders</Button>
        <h2 className="fw-bold mb-1" style={{ color: '#e5e7eb' }}>📍 Track Order</h2>
        <p style={{ color: '#6b7280', marginBottom: 32 }}>Order ID: <span style={{ color: '#f97316', fontWeight: 700 }}>{order.id}</span></p>

        {isCancelled ? (
          <Card style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '16px', textAlign: 'center', padding: '40px' }}>
            <div style={{ fontSize: '4rem' }}>❌</div>
            <h4 style={{ color: '#ef4444', fontWeight: 700, marginTop: 12 }}>Order Cancelled</h4>
            <p style={{ color: '#9ca3af' }}>This order has been cancelled.</p>
          </Card>
        ) : (
          <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
            <Card.Body className="p-4 p-md-5">
              <div style={{ position: 'relative' }}>
                {TRACKING_STEPS.map((step, i) => {
                  const isDone = i <= currentStep;
                  const isActive = i === currentStep;
                  return (
                    <div key={step} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: i < TRACKING_STEPS.length - 1 ? '32px' : 0, position: 'relative' }}>
                      {/* Vertical Line */}
                      {i < TRACKING_STEPS.length - 1 && (
                        <div style={{ position: 'absolute', left: '17px', top: '36px', width: '2px', height: '32px', background: i < currentStep ? '#f97316' : 'rgba(255,255,255,0.1)', transition: 'background 0.5s' }} />
                      )}
                      {/* Circle */}
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%', flexShrink: 0, marginRight: 20,
                        background: isDone ? '#f97316' : 'rgba(255,255,255,0.08)',
                        border: `2px solid ${isDone ? '#f97316' : 'rgba(255,255,255,0.2)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: isActive ? '0 0 16px rgba(249,115,22,0.6)' : 'none',
                        transition: 'all 0.3s',
                      }}>
                        {isDone ? <span style={{ color: '#fff', fontSize: '1rem' }}>✓</span> : <span style={{ color: '#6b7280', fontSize: '0.8rem' }}>{i + 1}</span>}
                      </div>
                      <div style={{ paddingTop: 4 }}>
                        <div style={{ color: isDone ? '#e5e7eb' : '#6b7280', fontWeight: isActive ? 700 : 500, fontSize: '0.95rem' }}>{step}</div>
                        {isActive && <div style={{ color: '#f97316', fontSize: '0.8rem', marginTop: 2 }}>Current Status</div>}
                        {isDone && !isActive && i === 0 && <div style={{ color: '#6b7280', fontSize: '0.78rem' }}>{new Date(order.placedAt).toLocaleString('en-IN')}</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>
        )}

        {/* Order Details */}
        <Card className="mt-4" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
          <Card.Body className="p-4">
            <h6 className="fw-bold mb-3" style={{ color: '#e5e7eb' }}>Order Details</h6>
            <Row className="mb-2">
              <Col xs={6} style={{ color: '#6b7280', fontSize: '0.85rem' }}>Payment Method</Col>
              <Col xs={6} style={{ color: '#e5e7eb', fontSize: '0.85rem', textTransform: 'capitalize' }}>{order.paymentMethod}</Col>
            </Row>
            <Row className="mb-2">
              <Col xs={6} style={{ color: '#6b7280', fontSize: '0.85rem' }}>Order Total</Col>
              <Col xs={6} style={{ color: '#f97316', fontWeight: 700 }}>{formatPrice(order.total)}</Col>
            </Row>
            <Row className="mb-2">
              <Col xs={6} style={{ color: '#6b7280', fontSize: '0.85rem' }}>Items</Col>
              <Col xs={6} style={{ color: '#e5e7eb', fontSize: '0.85rem' }}>{order.items.length} item(s)</Col>
            </Row>
            {order.estimatedDelivery && !isCancelled && (
              <Row>
                <Col xs={6} style={{ color: '#6b7280', fontSize: '0.85rem' }}>Est. Delivery</Col>
                <Col xs={6} style={{ color: '#10b981', fontWeight: 600, fontSize: '0.85rem' }}>{order.estimatedDelivery}</Col>
              </Row>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default Tracking;
