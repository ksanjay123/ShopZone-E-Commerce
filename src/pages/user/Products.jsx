import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import { formatPrice, CATEGORIES } from '../../utils/helpers';
import UserNavbar from '../../components/user/UserNavbar';

const Products = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const products = useSelector(state => state.products.items);
  const { user } = useSelector(state => state.auth);

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('cat') || 'All');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const filtered = products
    .filter(p => category === 'All' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (product) => {
    if (!user) { navigate('/login'); return; }
    dispatch(addToCart(product));
  };

  return (
    <div style={{ background: '#0f0f1a', minHeight: '100vh', color: '#fff' }}>
      <UserNavbar />
      <Container className="py-4">
        <h2 className="fw-bold mb-1" style={{ color: '#e5e7eb' }}>All Products</h2>
        <p style={{ color: '#6b7280' }}>{filtered.length} products found</p>

        <Row className="mb-4 g-3">
          <Col md={5}>
            <InputGroup>
              <Form.Control placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }} />
            </InputGroup>
          </Col>
          <Col md={3}>
            <Form.Select value={category} onChange={e => setCategory(e.target.value)}
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}>
              {CATEGORIES.map(c => <option key={c} value={c} style={{ background: '#1a1a2e' }}>{c}</option>)}
            </Form.Select>
          </Col>
          <Col md={3}>
            <Form.Select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}>
              <option value="default" style={{ background: '#1a1a2e' }}>Sort: Default</option>
              <option value="price-asc" style={{ background: '#1a1a2e' }}>Price: Low to High</option>
              <option value="price-desc" style={{ background: '#1a1a2e' }}>Price: High to Low</option>
              <option value="rating" style={{ background: '#1a1a2e' }}>Top Rated</option>
            </Form.Select>
          </Col>
        </Row>

        {/* Category Pills */}
        <div className="d-flex gap-2 flex-wrap mb-4">
          {CATEGORIES.map(cat => (
            <Button key={cat} size="sm" onClick={() => setCategory(cat)}
              style={{ borderRadius: '50px', border: '1px solid rgba(249,115,22,0.4)', background: cat === category ? '#f97316' : 'transparent', color: '#fff', padding: '5px 14px', transition: 'all 0.2s' }}>
              {cat}
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '4rem' }}>😕</div>
            <h5 style={{ color: '#9ca3af' }}>No products found</h5>
            <Button onClick={() => { setSearch(''); setCategory('All'); }} style={{ background: '#f97316', border: 'none', borderRadius: '8px', marginTop: '12px' }}>Clear Filters</Button>
          </div>
        ) : (
          <Row xs={1} sm={2} md={3} lg={4} className="g-4">
            {filtered.map(product => (
              <Col key={product.id}>
                <Card style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', overflow: 'hidden', height: '100%', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(249,115,22,0.15)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ height: '200px', overflow: 'hidden', cursor: 'pointer', position: 'relative' }} onClick={() => navigate(`/products/${product.id}`)}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                      onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                      onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                    {product.stock <= 5 && <Badge bg="danger" style={{ position: 'absolute', top: 8, right: 8 }}>Low Stock</Badge>}
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Badge bg="secondary" className="mb-2 align-self-start" style={{ fontSize: '0.7rem' }}>{product.category}</Badge>
                    <Card.Title style={{ color: '#e5e7eb', fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', marginBottom: '4px' }} onClick={() => navigate(`/products/${product.id}`)}>
                      {product.name}
                    </Card.Title>
                    <div style={{ color: '#9ca3af', fontSize: '0.8rem', marginBottom: '8px' }}>★ {product.rating} ({product.reviews} reviews)</div>
                    <div style={{ color: '#6b7280', fontSize: '0.78rem', marginBottom: '8px' }}>Stock: {product.stock}</div>
                    <div className="d-flex justify-content-between align-items-center mt-auto mb-2">
                      <span style={{ color: '#f97316', fontWeight: 700, fontSize: '1.1rem' }}>{formatPrice(product.price)}</span>
                    </div>
                    <div className="d-flex gap-2">
                      <Button size="sm" variant="outline-light" style={{ borderRadius: '8px', flex: 1, fontSize: '0.8rem' }} onClick={() => navigate(`/products/${product.id}`)}>Details</Button>
                      <Button size="sm" onClick={() => handleAddToCart(product)} disabled={product.stock === 0}
                        style={{ background: '#f97316', border: 'none', borderRadius: '8px', flex: 1, fontSize: '0.8rem', fontWeight: 600 }}>
                        {product.stock === 0 ? 'Out of Stock' : '+ Cart'}
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Products;
