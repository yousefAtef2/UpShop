import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ 
    name: '', email: '', phone: '', address: '', city: '', 
    payment: 'card',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    paypalEmail: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      clearCart();
    }, 2500);
  };

  if (done) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center" style={{ paddingTop: '100px' }}>
        <Card className="glass-ultra text-center p-5 border-0 text-white" style={{ maxWidth: '500px' }}>
          <div className="display-1 mb-4 check-anim">🎉</div>
          <h2 className="fw-bold mb-3 neon-text">Order Confirmed!</h2>
          <p className="text-white-50 mb-4">Thank you for your purchase. We'll send you a confirmation email shortly.</p>
          <Button onClick={() => navigate('/')} className="btn-glow-primary rounded-pill px-5 py-3 fw-bold border-0">
            Continue Shopping →
          </Button>
        </Card>
      </div>
    );
  }

  const showCardFields = form.payment === 'card';
  const showPaypalFields = form.payment === 'paypal';

  return (
    <div className="min-vh-100 py-5" style={{ paddingTop: '100px' ,marginTop: '100px' }}>
      <Container>
        <h2 className="display-4 fw-bold mb-5 text-white">
          <span className="neon-text">💳</span> Checkout
        </h2>
        
        <Row className="g-4">
          <Col lg={7}>
            <Card className="glass-ultra border-0 text-white">
              <Card.Body className="p-4">
                <Form onSubmit={handleSubmit}>
                  <h5 className="fw-bold mb-3 text-white-50">👤 Personal Info</h5>
                  <Row className="g-3 mb-4">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-bold small">Full Name</Form.Label>
                        <Form.Control required value={form.name} onChange={e => setForm({...form, name: e.target.value})} 
                          className="input-glow rounded-pill px-4 py-2" placeholder="John Doe" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-bold small">Email</Form.Label>
                        <Form.Control required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} 
                          className="input-glow rounded-pill px-4 py-2" placeholder="john@example.com" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-bold small">Phone</Form.Label>
                        <Form.Control required type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} 
                          className="input-glow rounded-pill px-4 py-2" placeholder="+1 234 567 890" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="fw-bold small">City</Form.Label>
                        <Form.Control required value={form.city} onChange={e => setForm({...form, city: e.target.value})} 
                          className="input-glow rounded-pill px-4 py-2" placeholder="New York" />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="fw-bold small">Address</Form.Label>
                        <Form.Control required value={form.address} onChange={e => setForm({...form, address: e.target.value})} 
                          className="input-glow rounded-4 px-4 py-2" placeholder="123 Street Name, Apartment 4B" />
                      </Form.Group>
                    </Col>
                  </Row>

                  <h5 className="fw-bold mb-3 text-white-50">💳 Payment Method</h5>
                  <div className="d-flex gap-3 mb-4 flex-wrap">
                    {[
                      { id: 'card', icon: '💳', label: 'Credit Card' },
                      { id: 'paypal', icon: '🅿️', label: 'PayPal' },
                      { id: 'cod', icon: '💵', label: 'Cash on Delivery' }
                    ].map(method => (
                      <div 
                        key={method.id}
                        onClick={() => setForm({...form, payment: method.id})}
                        className={`flex-grow-1 p-3 rounded-4 text-center cursor-pointer transition-all ${
                          form.payment === method.id 
                            ? 'border-2' 
                            : 'border border-white border-opacity-10'
                        }`}
                        style={{ 
                          cursor: 'pointer',
                          background: form.payment === method.id 
                            ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))' 
                            : 'rgba(255,255,255,0.03)',
                          borderColor: form.payment === method.id ? '#6366f1' : undefined
                        }}
                      >
                        <div className="fs-2 mb-1">{method.icon}</div>
                        <div className="small fw-bold">{method.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Credit Card Fields */}
                  <div className={`payment-fields ${showCardFields ? 'show' : ''}`}>
                    <div className="mb-4">
                      {/* Visual Card */}
                      <div className="credit-card-visual mb-4 text-white">
                        <div className="d-flex justify-content-between align-items-start mb-4 position-relative">
                          <div className="fs-4">💳</div>
                          <div className="fs-6 fw-bold opacity-75">VISA</div>
                        </div>
                        <div className="fs-4 fw-bold mb-3 tracking-widest position-relative">
                          {form.cardNumber || '•••• •••• •••• ••••'}
                        </div>
                        <div className="d-flex justify-content-between position-relative">
                          <div>
                            <div className="small opacity-75">Card Holder</div>
                            <div className="fw-bold">{form.cardName || 'YOUR NAME'}</div>
                          </div>
                          <div>
                            <div className="small opacity-75">Expires</div>
                            <div className="fw-bold">{form.cardExpiry || 'MM/YY'}</div>
                          </div>
                        </div>
                      </div>

                      <Row className="g-3">
                        <Col xs={12}>
                          <Form.Group>
                            <Form.Label className="fw-bold small">Card Number</Form.Label>
                            <Form.Control 
                              value={form.cardNumber} 
                              onChange={e => setForm({...form, cardNumber: e.target.value})} 
                              className="input-glow rounded-pill px-4 py-2" 
                              placeholder="1234 5678 9012 3456"
                              maxLength="19" 
                            />
                          </Form.Group>
                        </Col>
                        <Col xs={12}>
                          <Form.Group>
                            <Form.Label className="fw-bold small">Card Holder Name</Form.Label>
                            <Form.Control  
                              value={form.cardName} 
                              onChange={e => setForm({...form, cardName: e.target.value})} 
                              className="input-glow rounded-pill px-4 py-2" 
                              placeholder="JOHN DOE"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label className="fw-bold small">Expiry Date</Form.Label>
                            <Form.Control 
                              value={form.cardExpiry} 
                              onChange={e => setForm({...form, cardExpiry: e.target.value})} 
                              className="input-glow rounded-pill px-4 py-2" 
                              placeholder="MM/YY"
                              maxLength="5"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label className="fw-bold small">CVV</Form.Label>
                            <Form.Control  
                              value={form.cardCvv} 
                              onChange={e => setForm({...form, cardCvv: e.target.value})} 
                              className="input-glow rounded-pill px-4 py-2" 
                              placeholder="123"
                              maxLength="4"
                              type="password"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </div>
                  </div>

                  {/* PayPal Fields */}
                  <div className={`payment-fields ${showPaypalFields ? 'show' : ''}`}>
                    <div className="mb-4 p-4 rounded-4" style={{ background: 'rgba(0,82,155,0.1)', border: '1px solid rgba(0,82,155,0.3)' }}>
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="fs-2">🅿️</span>
                        <div>
                          <div className="fw-bold">PayPal Checkout</div>
                          <div className="small text-white-50">Secure payment via PayPal</div>
                        </div>
                      </div>
                      <Form.Group>
                        <Form.Label className="fw-bold small">PayPal Email</Form.Label>
                        <Form.Control 
                          value={form.paypalEmail} 
                          onChange={e => setForm({...form, paypalEmail: e.target.value})} 
                          className="input-glow rounded-pill px-4 py-2" 
                          placeholder="your@paypal.com"
                          type="email"
                        />
                      </Form.Group>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-100 btn-glow-primary rounded-pill py-3 fw-bold fs-5 border-0 mt-2"
                  >
                    {loading ? (
                      <span className="d-flex align-items-center justify-content-center gap-2">
                        <span className="spinner-border spinner-border-sm" />
                        Processing...
                      </span>
                    ) : (
                      `Pay $${(totalPrice * 1.1).toLocaleString(undefined, {minimumFractionDigits: 2})}`
                    )}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={5}>
            <Card className="glass-ultra border-0 text-white sticky-top" style={{ top: '100px' }}>
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4 neon-text">Order Details</h4>
                {cartItems.map(item => (
                  <div key={item.id} className="d-flex align-items-center gap-3 mb-3 p-2 rounded-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <img src={item.image} alt="" style={{width: '50px', height: '50px', objectFit: 'cover'}} className="rounded-3" />
                    <div className="flex-grow-1">
                      <div className="fw-bold small">{item.name}</div>
                      <div className="text-white-50 smaller">Qty: {item.quantity}</div>
                    </div>
                    <div className="fw-bold">${(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                ))}
                <div className="section-divider my-3" style={{ margin: '15px 0' }} />
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-white-50">Subtotal</span>
                  <span className="fw-bold">${totalPrice.toLocaleString()}</span>
                </div>
                {totalPrice > 1000 ? (
                  <>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-white-50">Tax (5%)</span>
                  <span className="fw-bold">${(totalPrice * 0.05).toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between fw-bold fs-4 mt-3">
                  <span>Total</span>
                  <span className="price-tag-luxe">${(totalPrice * 0.95).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                </>
                ) :
                <>
                {/* <div className="d-flex justify-content-between mb-2">
                  <span className="text-white-50">Tax (5%)</span>
                  <span className="fw-bold">${(totalPrice * 0.05).toFixed(2)}</span>
                </div> */}
                <div className="d-flex justify-content-between fw-bold fs-4 mt-3">
                  <span>Total</span>
                  <span className="price-tag-luxe">${(totalPrice ).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                </>}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}