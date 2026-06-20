import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { formatPrice, CATEGORIES } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const { user } = useSelector(state => state.auth);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const featured = products.slice(0, 8);

  const handleAddToCart = (product) => {
    if (!user) { navigate('/login'); return; }
    dispatch(addToCart(product));
  };

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '80px 0 60px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '300px', height: '300px', background: 'rgba(249,115,22,0.1)', borderRadius: '50%', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '400px', height: '400px', background: 'rgba(99,102,241,0.1)', borderRadius: '50%', filter: 'blur(80px)' }} />
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <Badge bg="warning" text="dark" className="mb-3 px-3 py-2">🔥 New Arrivals Every Week</Badge>
              <h1 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1.2, marginBottom: '20px' }}>
                Shop the <span style={{ color: '#f97316' }}>Best Deals</span><br />Online Today
              </h1>
              <p style={{ color: '#9ca3af', fontSize: '1.1rem', marginBottom: '30px' }}>
                Discover thousands of products at unbeatable prices. Electronics, fashion, home & more.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button onClick={() => navigate('/products')} style={{ background: '#f97316', border: 'none', padding: '12px 30px', borderRadius: '50px', fontWeight: 700, fontSize: '1rem' }}>
                  Shop Now →
                </Button>
                <Button variant="outline-light" onClick={() => navigate('/register')} style={{ padding: '12px 30px', borderRadius: '50px', fontWeight: 600 }}>
                  Join Free
                </Button>
              </div>
              <div className="d-flex gap-4 mt-4">
                {[['10K+', 'Products'], ['50K+', 'Customers'], ['4.8★', 'Rating']].map(([val, label]) => (
                  <div key={label}>
                    <div style={{ color: '#f97316', fontWeight: 800, fontSize: '1.4rem' }}>{val}</div>
                    <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>{label}</div>
                  </div>
                ))}
              </div>
            </Col>
            <Col md={5} className="text-center d-none d-md-block">
              <div style={{ fontSize: '10rem', filter: 'drop-shadow(0 0 40px rgba(249,115,22,0.4))' }}>🛍️</div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Search */}
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={7}>
            <InputGroup size="lg">
              <Form.Control
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && navigate(`/products?q=${search}`)}
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', borderRadius: '50px 0 0 50px', padding: '14px 20px' }}
              />
              <Button onClick={() => navigate(`/products?q=${search}`)} style={{ background: '#f97316', border: 'none', borderRadius: '0 50px 50px 0', padding: '0 28px', fontWeight: 600 }}>
                Search
              </Button>
            </InputGroup>
          </Col>
        </Row>
      </Container>

      {/* Categories */}
      <Container className="mb-4">
        <h4 className="fw-bold mb-3" style={{ color: '#e5e7eb' }}>Browse Categories</h4>
        <div className="d-flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <Button key={cat} size="sm" onClick={() => navigate(cat === 'All' ? '/products' : `/products?cat=${cat}`)}
              style={{ borderRadius: '50px', border: '1px solid rgba(249,115,22,0.4)', background: cat === activeCategory ? '#f97316' : 'transparent', color: '#fff', padding: '6px 16px' }}
              onMouseEnter={e => e.target.style.background = '#f97316'}
              onMouseLeave={e => { if (cat !== activeCategory) e.target.style.background = 'transparent'; }}
            >
              {cat}
            </Button>
          ))}
        </div>
      </Container>

      {/* Featured Products */}
      <Container className="pb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0" style={{ color: '#e5e7eb' }}>Featured Products</h4>
          <Button variant="link" style={{ color: '#f97316', textDecoration: 'none' }} onClick={() => navigate('/products')}>View All →</Button>
        </div>
        <Row xs={1} sm={2} md={3} lg={4} className="g-4">
          {featured.map(product => (
            <Col key={product.id}>
              <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden', height: '100%', transition: 'transform 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(249,115,22,0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ height: '200px', overflow: 'hidden', cursor: 'pointer' }} onClick={() => navigate(`/products/${product.id}`)}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                </div>
                <Card.Body className="d-flex flex-column">
                  <Badge bg="secondary" className="mb-2 align-self-start" style={{ fontSize: '0.7rem' }}>{product.category}</Badge>
                  <Card.Title style={{ color: '#e5e7eb', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer' }} onClick={() => navigate(`/products/${product.id}`)}>
                    {product.name}
                  </Card.Title>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span style={{ color: '#f97316', fontWeight: 700, fontSize: '1.1rem' }}>{formatPrice(product.price)}</span>
                    <span style={{ color: '#fbbf24', fontSize: '0.85rem' }}>★ {product.rating}</span>
                  </div>
                  <Button size="sm" className="mt-2" onClick={() => handleAddToCart(product)}
                    style={{ background: '#f97316', border: 'none', borderRadius: '8px', fontWeight: 600 }}>
                    Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Footer */}
      <div style={{ background: 'rgba(0,0,0,0.3)', padding: '30px 0', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ color: '#6b7280', margin: 0 }}>© 2024 ShopZone. All rights reserved. Built with ❤️ using React.</p>
      </div>
    </div>
  );
};

export default Home;
