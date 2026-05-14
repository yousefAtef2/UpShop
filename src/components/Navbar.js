import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Navbar as BSNavbar, Container, Nav, Form } from 'react-bootstrap';

export default function Navbar({ searchTerm, setSearchTerm }) {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="animated-bg" />
      <BSNavbar 
        expand="lg" 
        fixed="top"
        className={`navbar-luxe ${scrolled ? 'scrolled' : ''}`}
        style={{ padding: scrolled ? '10px 0' : '20px 0' }}
      >
        <Container>
          <BSNavbar.Brand 
            as={Link} 
            to="/" 
            className="fw-bold fs-2 text-white d-flex align-items-center gap-2"
          >
            <span className="badge-pulse d-inline-flex align-items-center justify-content-center" 
              style={{ 
                width: '45px', 
                height: '45px', 
                background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                borderRadius: '14px',
                fontSize: '1.5rem'
              }}>
              🛍️
            </span>
            <span className="neon-text">LUXE</span>
          </BSNavbar.Brand>
          
          <BSNavbar.Toggle className="border-0 bg-white bg-opacity-10" />
          
          <BSNavbar.Collapse>
            <Nav className="mx-auto gap-2">
              {[
                { path: '/', label: 'Home', icon: '🏠' },
                { path: '/cart', label: 'Cart', icon: '🛒' }
              ].map(item => (
                <Nav.Link 
                  key={item.path}
                  as={Link} 
                  to={item.path} 
                  className={`px-4 py-2 rounded-xl transition-all fw-medium ${
                    location.pathname === item.path 
                      ? 'text-white' 
                      : 'text-white-50 hover:text-white'
                  }`}
                  style={{
                    background: location.pathname === item.path 
                      ? 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.2))' 
                      : 'transparent',
                    border: location.pathname === item.path 
                      ? '1px solid rgba(99,102,241,0.3)' 
                      : '1px solid transparent'
                  }}
                >
                  <span className="me-2">{item.icon}</span>
                  {item.label}
                  {item.path === '/cart' && totalItems > 0 && (
                    <span className="ms-2 badge-pulse" style={{
                      background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
                      color: 'white',
                      padding: '2px 10px',
                      borderRadius: '20px',
                      fontSize: '0.75rem'
                    }}>
                      {totalItems}
                    </span>
                  )}
                </Nav.Link>
              ))}
            </Nav>
            
            <Form className="d-flex">
              <div className="position-relative">
                <Form.Control
                  type="search"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-glow rounded-pill px-4 py-2"
                  style={{ width: '280px', paddingRight: '45px' }}
                />
                <span className="position-absolute end-0 top-50 translate-middle-y me-3 text-white-50">🔍</span>
              </div>
            </Form>
          </BSNavbar.Collapse>
        </Container>
      </BSNavbar>
    </>
  );
}