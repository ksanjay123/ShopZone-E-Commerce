import React, { useState } from 'react';
import { Navbar, Nav, Container, Badge, Dropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { clearCart } from '../../store/slices/cartSlice';
import 'bootstrap/dist/css/bootstrap.min.css';

const UserNavbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const [expanded, setExpanded] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" expanded={expanded} className="user-navbar shadow">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4" style={{ color: '#f97316' }}>
          🛍️ ShopZone
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="user-nav" onClick={() => setExpanded(!expanded)} />
        <Navbar.Collapse id="user-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>Home</Nav.Link>
            <Nav.Link as={Link} to="/products" onClick={() => setExpanded(false)}>Products</Nav.Link>
          </Nav>
          <Nav className="align-items-center gap-2">
            <Nav.Link as={Link} to="/cart" onClick={() => setExpanded(false)} className="position-relative">
              🛒
              {totalItems > 0 && (
                <Badge bg="warning" text="dark" pill className="position-absolute top-0 start-100 translate-middle">
                  {totalItems}
                </Badge>
              )}
            </Nav.Link>
            {user ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="outline-warning" size="sm" id="user-dropdown">
                  👤 {user.name}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/profile">My Profile</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/orders">My Orders</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">
                  <span className="btn btn-warning btn-sm px-3">Register</span>
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default UserNavbar;
