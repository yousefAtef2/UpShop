import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Card, Button } from 'react-bootstrap';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const stars = Array(5).fill(0).map((_, i) => (
    <span key={i} className={i < Math.floor(product.rating) ? 'star-gold' : 'text-white-50'}>
      ★
    </span>
  ));

  const getBadgeColor = (badge) => {
    const colors = {
      'Bestseller': 'linear-gradient(135deg, #f59e0b, #fbbf24)',
      'Popular': 'linear-gradient(135deg, #ec4899, #f43f5e)',
      'Premium': 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
      'Luxury': 'linear-gradient(135deg, #6366f1, #818cf8)',
      'New': 'linear-gradient(135deg, #10b981, #34d399)',
      'Hot': 'linear-gradient(135deg, #ef4444, #f87171)',
      'Pro': 'linear-gradient(135deg, #3b82f6, #60a5fa)',
      'Classic': 'linear-gradient(135deg, #f97316, #fb923c)',
      'Exclusive': 'linear-gradient(135deg, #14b8a6, #2dd4bf)'
    };
    return colors[badge] || 'linear-gradient(135deg, #6366f1, #8b5cf6)';
  };

  return (
    <Card className="glass-ultra h-100 border-0 text-white">
      {/* Image with effects */}
      <div className="card-img-wrap" style={{ height: '240px' }}>
        <Card.Img 
          variant="top" 
          src={product.image} 
          style={{ height: '100%', objectFit: 'cover' }}
        />
        <div className="card-img-overlay" />
        
        {/* Badge */}
        {product.badge && (
          <div className="position-absolute top-0 start-0 m-3">
            <span className="badge-pulse px-3 py-1 rounded-pill fw-bold text-white" 
              style={{ 
                background: getBadgeColor(product.badge),
                fontSize: '0.7rem',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Quick Actions */}
        <div className="quick-actions">
          <button 
            className="quick-btn"
            onClick={() => setIsLiked(!isLiked)}
            style={{ color: isLiked ? '#f43f5e' : 'white' }}
          >
            {isLiked ? '❤️' : '🤍'}
          </button>
          <button className="quick-btn">👁️</button>
          <button className="quick-btn">↗️</button>
        </div>
      </div>

      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className="text-white-50 small fw-bold text-uppercase tracking-wider">
            {product.brand}
          </span>
          <div className="small">
            {stars} <span className="text-white-50 ms-1">({product.reviews})</span>
          </div>
        </div>

        <Card.Title className="fw-bold fs-5 mb-2 text-white" style={{ minHeight: '52px' }}>
          {product.name}
        </Card.Title>
        
        <Card.Text className="text-white-50 small flex-grow-1 mb-3" style={{ minHeight: '40px' }}>
          {product.description}
        </Card.Text>

        <div className="d-flex justify-content-between align-items-center mt-auto pt-3" 
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="price-tag-luxe">
            ${product.price.toLocaleString()}
          </div>
          <Button 
            onClick={handleAdd}
            className={`btn-glow-primary rounded-pill px-4 py-2 fw-bold border-0 ripple ${
              isAdded ? 'bg-success' : ''
            }`}
            style={{
              background: isAdded ? '#10b981' : '',
              transition: 'all 0.3s'
            }}
          >
            {isAdded ? (
              <span className="d-flex align-items-center gap-2">
                <span className="check-anim d-inline-block">✓</span> Added!
              </span>
            ) : (
              <span>🛒 Add</span>
            )}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}