import React from 'react';
import { Container, Row, Col, Card, Button, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 999 ? 0 : 99;
  const total = subtotal + shipping;

  if (!user) return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <div className="text-center py-5">
        <div style={{ fontSize: '4rem' }}>🛒</div>
        <h4 style={{ color: '#9ca3af' }}>Please login to view your cart</h4>
        <Button onClick={() => navigate('/login')} style={{ background: '#f97316', border: 'none', marginTop: 16, borderRadius: 8 }}>Login</Button>
      </div>
    </div>
  );

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-5">
        <h2 className="fw-bold mb-4" style={{ color: '#e5e7eb' }}>🛒 Your Cart</h2>
        {items.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '5rem' }}>🛒</div>
            <h4 style={{ color: '#9ca3af', marginTop: 16 }}>Your cart is empty</h4>
            <p style={{ color: '#6b7280' }}>Add some products to get started!</p>
            <Button onClick={() => navigate('/products')} style={{ background: '#f97316', border: 'none', borderRadius: '10px', padding: '12px 30px', fontWeight: 600 }}>
              Browse Products
            </Button>
          </div>
        ) : (
          <Row className="g-4">
            <Col md={8}>
              {items.map(item => (
                <Card key={item.id} className="mb-3" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}>
                  <Card.Body>
                    <Row className="align-items-center">
                      <Col xs={3} md={2}>
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '70px', objectFit: 'cover', borderRadius: '10px' }} />
                      </Col>
                      <Col xs={9} md={5}>
                        <div style={{ color: '#e5e7eb', fontWeight: 600 }}>{item.name}</div>
                        <div style={{ color: '#f97316', fontWeight: 700 }}>{formatPrice(item.price)}</div>
                      </Col>
                      <Col xs={6} md={3} className="mt-2 mt-md-0">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '6px 12px', width: 'fit-content' }}>
                          <button onClick={() => { if (item.quantity === 1) dispatch(removeFromCart(item.id)); else dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 })); }}
                            style={{ background: 'none', border: 'none', color: '#f97316', fontSize: '1.2rem', cursor: 'pointer' }}>−</button>
                          <span style={{ color: '#fff', fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                          <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                            style={{ background: 'none', border: 'none', color: '#f97316', fontSize: '1.2rem', cursor: 'pointer' }}>+</button>
                        </div>
                      </Col>
                      <Col xs={6} md={2} className="text-end mt-2 mt-md-0">
                        <div style={{ color: '#e5e7eb', fontWeight: 700 }}>{formatPrice(item.price * item.quantity)}</div>
                        <button onClick={() => dispatch(removeFromCart(item.id))}
                          style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '0.8rem', cursor: 'pointer', marginTop: 4 }}>✕ Remove</button>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>
              ))}
              <Button variant="outline-danger" size="sm" onClick={() => dispatch(clearCart())} style={{ borderRadius: '8px' }}>Clear Cart</Button>
            </Col>
            <Col md={4}>
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', position: 'sticky', top: '80px' }}>
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-4" style={{ color: '#e5e7eb' }}>Order Summary</h5>
                  <div className="d-flex justify-content-between mb-2" style={{ color: '#9ca3af' }}>
                    <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span style={{ color: '#e5e7eb' }}>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3" style={{ color: '#9ca3af' }}>
                    <span>Shipping</span>
                    <span style={{ color: shipping === 0 ? '#10b981' : '#e5e7eb' }}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                  </div>
                  {shipping > 0 && <div style={{ background: 'rgba(249,115,22,0.1)', borderRadius: '8px', padding: '8px 12px', marginBottom: '12px', fontSize: '0.8rem', color: '#f97316' }}>
                    Add {formatPrice(1000 - subtotal)} more for FREE shipping!
                  </div>}
                  <hr style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                  <div className="d-flex justify-content-between mb-4" style={{ color: '#e5e7eb', fontWeight: 700, fontSize: '1.1rem' }}>
                    <span>Total</span>
                    <span style={{ color: '#f97316' }}>{formatPrice(total)}</span>
                  </div>
                  <Button onClick={() => navigate('/checkout')} style={{ width: '100%', background: '#f97316', border: 'none', borderRadius: '10px', padding: '12px', fontWeight: 700, fontSize: '1rem' }}>
                    Proceed to Checkout →
                  </Button>
                  <Button variant="link" onClick={() => navigate('/products')} style={{ width: '100%', color: '#9ca3af', textDecoration: 'none', marginTop: 8 }}>
                    Continue Shopping
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Cart;
