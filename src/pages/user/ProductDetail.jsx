import React, { useState } from 'react';
import { Container, Row, Col, Button, Badge, Card } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const { user } = useSelector(state => state.auth);
  const product = products.find(p => p.id === id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <div className="text-center py-5"><h4 style={{ color: '#9ca3af' }}>Product not found</h4>
        <Button onClick={() => navigate('/products')} style={{ background: '#f97316', border: 'none', marginTop: 16, borderRadius: 8 }}>Back to Products</Button>
      </div>
    </div>
  );

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    dispatch(addToCart({ ...product, quantity: qty }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const renderStars = (rating) => {
    return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));
  };

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-5">
        <Button variant="link" onClick={() => navigate(-1)} style={{ color: '#f97316', textDecoration: 'none', padding: 0, marginBottom: 24 }}>← Back</Button>
        <Row className="g-5">
          <Col md={5}>
            <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
            </div>
          </Col>
          <Col md={7}>
            <Badge bg="secondary" className="mb-3">{product.category}</Badge>
            <h2 style={{ color: '#e5e7eb', fontWeight: 700, marginBottom: 12 }}>{product.name}</h2>
            <div style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: 8 }}>
              {renderStars(product.rating)} <span style={{ color: '#9ca3af', fontSize: '0.9rem' }}>({product.reviews} reviews)</span>
            </div>
            <h3 style={{ color: '#f97316', fontWeight: 800, fontSize: '2rem', marginBottom: 16 }}>{formatPrice(product.price)}</h3>
            <p style={{ color: '#9ca3af', lineHeight: 1.7, marginBottom: 24 }}>{product.description}</p>

            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '16px', marginBottom: 24 }}>
              <Row>
                <Col xs={6}><span style={{ color: '#6b7280', fontSize: '0.85rem' }}>Category</span><br /><span style={{ color: '#e5e7eb', fontWeight: 600 }}>{product.category}</span></Col>
                <Col xs={6}><span style={{ color: '#6b7280', fontSize: '0.85rem' }}>Availability</span><br />
                  <span style={{ color: product.stock > 0 ? '#10b981' : '#ef4444', fontWeight: 600 }}>
                    {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                  </span>
                </Col>
              </Row>
            </div>

            <div className="d-flex align-items-center gap-3 mb-4">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '8px 16px' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ background: 'none', border: 'none', color: '#f97316', fontSize: '1.4rem', cursor: 'pointer', lineHeight: 1 }}>−</button>
                <span style={{ color: '#fff', fontWeight: 700, minWidth: '24px', textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={{ background: 'none', border: 'none', color: '#f97316', fontSize: '1.4rem', cursor: 'pointer', lineHeight: 1 }}>+</button>
              </div>
              <Button onClick={handleAddToCart} disabled={product.stock === 0}
                style={{ background: added ? '#10b981' : '#f97316', border: 'none', borderRadius: '10px', padding: '12px 30px', fontWeight: 700, fontSize: '1rem', transition: 'all 0.3s', flex: 1 }}>
                {added ? '✓ Added to Cart!' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
            </div>
            <Button variant="outline-light" style={{ width: '100%', borderRadius: '10px', padding: '12px', fontWeight: 600 }}
              onClick={() => { handleAddToCart(); navigate('/cart'); }}>
              Buy Now
            </Button>
          </Col>
        </Row>

        {related.length > 0 && (
          <div className="mt-5">
            <h4 className="fw-bold mb-4" style={{ color: '#e5e7eb' }}>Related Products</h4>
            <Row xs={2} md={4} className="g-3">
              {related.map(p => (
                <Col key={p.id}>
                  <Card onClick={() => navigate(`/products/${p.id}`)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                    <Card.Body className="p-2">
                      <div style={{ color: '#e5e7eb', fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</div>
                      <div style={{ color: '#f97316', fontWeight: 700 }}>{formatPrice(p.price)}</div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>
    </div>
  );
};

export default ProductDetail;
