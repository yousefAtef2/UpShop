import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ paddingTop: '100px' }}>
        <Card className="glass-ultra text-center p-5 border-0 text-white" style={{ maxWidth: '500px' }}>
          <div className="display-1 mb-4 float-animation">🛒</div>
          <h2 className="fw-bold mb-3">Your Cart is Empty</h2>
          <p className="text-white-50 mb-4">Discover amazing products and add them to your cart</p>
          <Button as={Link} to="/" className="btn-glow-primary rounded-pill px-5 py-3 fw-bold border-0">
            Start Shopping →
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-vh-100 py-5 " style={{ paddingTop: '100px',marginTop: '100px '}}>
      <Container>
        <h2 className="display-4 fw-bold mb-5 text-white">
          <span className="neon-text">🛒</span> Shopping Cart
        </h2>
        
        <Row className="g-4">
          <Col lg={8}>
            {cartItems.map((item, index) => (
              <Card key={item.id} className="glass-ultra mb-3 border-0 text-white cart-item-anim" 
                style={{ animationDelay: `${index * 0.1}s` }}>
                <Card.Body className="d-flex align-items-center gap-4 flex-wrap flex-md-nowrap">
                  <div className="img-zoom rounded-3" style={{ width: '100px', height: '100px', flexShrink: 0 }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div className="flex-grow-1">
                    <h5 className="fw-bold mb-1">{item.name}</h5>
                    <p className="text-white-50 small mb-2">{item.brand}</p>
                    <div className="price-tag-luxe fs-4">${(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <Button variant="outline-light" size="sm" className="rounded-circle border-opacity-25" 
                      style={{ width: '38px', height: '38px' }} 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</Button>
                    <Badge bg="dark" className="fs-6 px-3 py-2 rounded-pill">{item.quantity}</Badge>
                    <Button variant="outline-light" size="sm" className="rounded-circle border-opacity-25" 
                      style={{ width: '38px', height: '38px' }} 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                  </div>
                  <Button variant="outline-danger" size="sm" className="rounded-circle border-opacity-25" 
                    style={{ width: '40px', height: '40px' }} 
                    onClick={() => removeFromCart(item.id)}>🗑️</Button>
                </Card.Body>
              </Card>
            ))}
            
            <Button variant="link" className="text-danger fw-bold mt-2" onClick={clearCart}>
              🗑️ Clear All Items
            </Button>
          </Col>

          <Col lg={4}>
            <Card className="glass-ultra border-0 text-white sticky-top" style={{ top: '100px' }}>
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4 neon-text">Order Summary</h4>
                
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-white-50">Items ({cartItems.reduce((s, i) => s + i.quantity, 0)})</span>
                  <span className="fw-bold">${totalPrice.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-white-50">Shipping</span>
                  <span className="text-success fw-bold">FREE</span>
                </div>
                
                {totalPrice > 1000 ? (
                  <>
                    <div className="d-flex justify-content-between mb-3">
                      <span className="text-white-50">Tax (5%)</span>
                      <span className="fw-bold">${(totalPrice * 0.05).toFixed(2)}</span>
                    </div>
                    <div className="section-divider my-3" style={{ margin: '15px 0' }} />
                    <div className="d-flex justify-content-between mb-4">
                      <span className="fw-bold fs-5">Total</span>
                      <span className="price-tag-luxe fs-3">
                        ${(totalPrice * 0.95).toLocaleString(undefined, {minimumFractionDigits: 2})}
                      </span>
                    </div>
                      </>
                      ) :
                      <>
                      <div className="d-flex justify-content-between mb-4">
                        <span className="fw-bold fs-5">Total</span>
                        <span className="price-tag-luxe fs-3">
                          ${(totalPrice).toLocaleString(undefined, {minimumFractionDigits: 2})}
                        </span>
                      </div>
                      </>}
                {/* <div className="d-flex justify-content-between mb-3">
                  <span className="text-white-50">Tax (10%)</span>
                  <span className="fw-bold">${(totalPrice * 0.1).toFixed(2)}</span>
                </div>
                <div className="section-divider my-3" style={{ margin: '15px 0' }} />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold fs-5">Total</span>
                  <span className="price-tag-luxe fs-3">${(totalPrice * 1.1).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div> */}
              

                <Button 
                  as={Link} 
                  to="/checkout" 
                  className="w-100 btn-glow-primary rounded-pill py-3 fw-bold fs-5 border-0 mb-3"
                >
                  Checkout →
                </Button>
                
                <Button as={Link} to="/" variant="outline-light" className="w-100 rounded-pill py-2 border-opacity-25">
                  Continue Shopping
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}