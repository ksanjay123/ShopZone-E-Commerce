import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../../store/slices/cartSlice';
import { placeOrder } from '../../store/slices/ordersSlice';
import { formatPrice, generateId } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';

const STEPS = ['Shipping', 'Payment', 'Confirmation'];

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const [step, setStep] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [shipping, setShipping] = useState({ name: user?.name || '', email: user?.email || '', phone: '', address: '', city: '', state: '', pincode: '' });
  const [payment, setPayment] = useState({ method: 'card', cardNo: '', expiry: '', cvv: '', upiId: '' });

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shippingFee = subtotal > 999 ? 0 : 99;
  const total = subtotal + shippingFee;

  const inputStyle = { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: '8px' };

  const handlePlaceOrder = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    const id = 'ORD-' + generateId().toUpperCase().slice(0, 8);
    const order = {
      id, userId: user.id, userName: user.name, userEmail: user.email,
      items: items.map(i => ({ ...i })),
      shippingAddress: shipping, paymentMethod: payment.method,
      subtotal, shippingFee, total,
      status: 'Confirmed',
      placedAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
    };
    dispatch(placeOrder(order));
    dispatch(clearCart());
    setOrderId(id);
    setStep(2);
    setProcessing(false);
  };

  if (items.length === 0 && step !== 2) {
    return (
      <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
        <UserNavbar />
        <div className="text-center py-5">
          <h4 style={{ color: '#9ca3af' }}>Your cart is empty!</h4>
          <Button onClick={() => navigate('/products')} style={{ background: '#f97316', border: 'none', marginTop: 16, borderRadius: 8 }}>Shop Now</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-5">
        <h2 className="fw-bold mb-4" style={{ color: '#e5e7eb' }}>Checkout</h2>

        {/* Stepper */}
        <div className="d-flex align-items-center mb-5">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: i <= step ? '#f97316' : 'rgba(255,255,255,0.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.9rem' }}>{i < step ? '✓' : i + 1}</div>
                <div style={{ color: i <= step ? '#f97316' : '#6b7280', fontSize: '0.8rem', marginTop: 4, fontWeight: i === step ? 700 : 400 }}>{s}</div>
              </div>
              {i < 2 && <div style={{ flex: 1, height: 2, background: i < step ? '#f97316' : 'rgba(255,255,255,0.1)', margin: '0 8px', marginBottom: 20 }} />}
            </React.Fragment>
          ))}
        </div>

        <Row className="g-4">
          <Col md={8}>
            {/* Step 0: Shipping */}
            {step === 0 && (
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4" style={{ color: '#e5e7eb' }}>📦 Shipping Address</h5>
                  <Row className="g-3">
                    <Col md={6}><Form.Label style={{ color: '#9ca3af' }}>Full Name</Form.Label><Form.Control value={shipping.name} onChange={e => setShipping({ ...shipping, name: e.target.value })} style={inputStyle} /></Col>
                    <Col md={6}><Form.Label style={{ color: '#9ca3af' }}>Email</Form.Label><Form.Control type="email" value={shipping.email} onChange={e => setShipping({ ...shipping, email: e.target.value })} style={inputStyle} /></Col>
                    <Col md={6}><Form.Label style={{ color: '#9ca3af' }}>Phone</Form.Label><Form.Control value={shipping.phone} onChange={e => setShipping({ ...shipping, phone: e.target.value })} style={inputStyle} /></Col>
                    <Col md={12}><Form.Label style={{ color: '#9ca3af' }}>Address</Form.Label><Form.Control value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} style={inputStyle} /></Col>
                    <Col md={4}><Form.Label style={{ color: '#9ca3af' }}>City</Form.Label><Form.Control value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} style={inputStyle} /></Col>
                    <Col md={4}><Form.Label style={{ color: '#9ca3af' }}>State</Form.Label><Form.Control value={shipping.state} onChange={e => setShipping({ ...shipping, state: e.target.value })} style={inputStyle} /></Col>
                    <Col md={4}><Form.Label style={{ color: '#9ca3af' }}>Pincode</Form.Label><Form.Control value={shipping.pincode} onChange={e => setShipping({ ...shipping, pincode: e.target.value })} style={inputStyle} /></Col>
                  </Row>
                  <Button onClick={() => setStep(1)} disabled={!shipping.name || !shipping.address || !shipping.city || !shipping.pincode}
                    style={{ marginTop: 24, background: '#f97316', border: 'none', borderRadius: '10px', padding: '12px 30px', fontWeight: 600 }}>
                    Continue to Payment →
                  </Button>
                </Card.Body>
              </Card>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4" style={{ color: '#e5e7eb' }}>💳 Payment Method</h5>
                  <div className="d-flex gap-3 mb-4 flex-wrap">
                    {[['card', '💳 Credit/Debit Card'], ['upi', '📱 UPI'], ['cod', '💵 Cash on Delivery']].map(([val, label]) => (
                      <div key={val} onClick={() => setPayment({ ...payment, method: val })}
                        style={{ padding: '12px 20px', borderRadius: '10px', border: `2px solid ${payment.method === val ? '#f97316' : 'rgba(255,255,255,0.15)'}`, background: payment.method === val ? 'rgba(249,115,22,0.1)' : 'transparent', cursor: 'pointer', color: '#e5e7eb', fontWeight: 600, transition: 'all 0.2s' }}>
                        {label}
                      </div>
                    ))}
                  </div>
                  {payment.method === 'card' && (
                    <Row className="g-3">
                      <Col md={12}><Form.Label style={{ color: '#9ca3af' }}>Card Number</Form.Label><Form.Control placeholder="1234 5678 9012 3456" value={payment.cardNo} onChange={e => setPayment({ ...payment, cardNo: e.target.value })} style={inputStyle} /></Col>
                      <Col md={6}><Form.Label style={{ color: '#9ca3af' }}>Expiry</Form.Label><Form.Control placeholder="MM/YY" value={payment.expiry} onChange={e => setPayment({ ...payment, expiry: e.target.value })} style={inputStyle} /></Col>
                      <Col md={6}><Form.Label style={{ color: '#9ca3af' }}>CVV</Form.Label><Form.Control placeholder="•••" type="password" maxLength={3} value={payment.cvv} onChange={e => setPayment({ ...payment, cvv: e.target.value })} style={inputStyle} /></Col>
                    </Row>
                  )}
                  {payment.method === 'upi' && (
                    <Col md={8}><Form.Label style={{ color: '#9ca3af' }}>UPI ID</Form.Label><Form.Control placeholder="yourname@upi" value={payment.upiId} onChange={e => setPayment({ ...payment, upiId: e.target.value })} style={inputStyle} /></Col>
                  )}
                  {payment.method === 'cod' && <Alert variant="warning" className="py-2" style={{ borderRadius: '10px' }}>Cash on Delivery available. Extra ₹40 COD charge may apply.</Alert>}
                  <div className="d-flex gap-3 mt-4">
                    <Button variant="outline-light" onClick={() => setStep(0)} style={{ borderRadius: '10px', padding: '12px 20px' }}>← Back</Button>
                    <Button onClick={handlePlaceOrder} disabled={processing}
                      style={{ background: '#f97316', border: 'none', borderRadius: '10px', padding: '12px 30px', fontWeight: 700 }}>
                      {processing ? '⏳ Processing Payment…' : `Place Order • ${formatPrice(total)}`}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {/* Step 2: Confirmation */}
            {step === 2 && (
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', textAlign: 'center' }}>
                <Card.Body className="p-5">
                  <div style={{ fontSize: '5rem', marginBottom: 16 }}>🎉</div>
                  <h4 style={{ color: '#10b981', fontWeight: 700, marginBottom: 8 }}>Order Placed Successfully!</h4>
                  <p style={{ color: '#9ca3af', marginBottom: 4 }}>Your order ID is:</p>
                  <div style={{ background: 'rgba(249,115,22,0.15)', borderRadius: '10px', padding: '12px', marginBottom: 20, color: '#f97316', fontWeight: 800, fontSize: '1.2rem', letterSpacing: '2px' }}>{orderId}</div>
                  <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: 24 }}>
                    Thank you for your purchase! You'll receive a confirmation email shortly.
                  </p>
                  <div className="d-flex gap-3 justify-content-center">
                    <Button onClick={() => navigate('/orders')} style={{ background: '#f97316', border: 'none', borderRadius: '10px', padding: '12px 24px', fontWeight: 600 }}>View My Orders</Button>
                    <Button variant="outline-light" onClick={() => navigate('/')} style={{ borderRadius: '10px', padding: '12px 24px' }}>Continue Shopping</Button>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>

          {/* Order Summary Sidebar */}
          {step < 2 && (
            <Col md={4}>
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', position: 'sticky', top: '80px' }}>
                <Card.Body className="p-4">
                  <h6 className="fw-bold mb-3" style={{ color: '#e5e7eb' }}>Order Summary</h6>
                  <div style={{ maxHeight: '240px', overflowY: 'auto', marginBottom: 12 }}>
                    {items.map(item => (
                      <div key={item.id} className="d-flex align-items-center gap-2 mb-2">
                        <img src={item.image} alt={item.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '8px' }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ color: '#e5e7eb', fontSize: '0.82rem', fontWeight: 600 }}>{item.name}</div>
                          <div style={{ color: '#6b7280', fontSize: '0.75rem' }}>Qty: {item.quantity}</div>
                        </div>
                        <div style={{ color: '#f97316', fontWeight: 600, fontSize: '0.85rem' }}>{formatPrice(item.price * item.quantity)}</div>
                      </div>
                    ))}
                  </div>
                  <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                  <div className="d-flex justify-content-between mb-1" style={{ color: '#9ca3af', fontSize: '0.9rem' }}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                  <div className="d-flex justify-content-between mb-2" style={{ color: '#9ca3af', fontSize: '0.9rem' }}><span>Shipping</span><span style={{ color: shippingFee === 0 ? '#10b981' : '#e5e7eb' }}>{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span></div>
                  <div className="d-flex justify-content-between" style={{ color: '#f97316', fontWeight: 700, fontSize: '1.05rem' }}><span>Total</span><span>{formatPrice(total)}</span></div>
                </Card.Body>
              </Card>
            </Col>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default Checkout;
