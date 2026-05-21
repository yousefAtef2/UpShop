import React, { useState, useMemo, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import { Container, Row, Col } from 'react-bootstrap';

export default function HomePage({ searchTerm }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [scrollY, setScrollY] = useState(0);
  console.log(scrollY);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCategory, searchTerm]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.brand.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const featured = products.filter(p => p.rating >= 4.8).slice(0, 4);
  
  const stats = [
    { icon: '📦', value: products.length + '+', label: 'Products' },
    { icon: '⭐', value: '4.8', label: 'Rating' },
    { icon: '🚚', value: '24h', label: 'Delivery' },
    { icon: '👥', value: '50K+', label: 'Customers' }
  ];

  return (
    <div className="text-white">
      {/* Hero Section */}
      <section className="hero-section" style={{ paddingTop: '100px' }}>
        <div className="hero-grid" />
        <Container className="text-center position-relative z-1">
          <div className="float-animation mb-4">
            <span style={{ fontSize: '5rem', filter: 'drop-shadow(0 0 30px rgba(99,102,241,0.5))' }}>
              🛍️
            </span>
          </div>
          <h1 className="display-1 fw-bold mb-4">
            <span className="neon-text">LUXE</span> STORE
          </h1>
          <p className="lead fs-3 mb-5 text-white-50">
            Discover Premium Products for Your Lifestyle
          </p>
          
          <div className="d-flex justify-content-center gap-3 mb-5">
            <a href="#products" className="btn-glow-primary rounded-pill px-5 py-3 fw-bold fs-5 text-decoration-none">
              Explore Now →
            </a>
            <button className="rounded-pill px-5 py-3 fw-bold border border-white border-opacity-20 bg-transparent text-white hover-bg-white hover-text-dark transition-all">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <Row className="justify-content-center g-4 mt-5 reveal">
            {stats.map((stat, i) => (
              <Col key={i} xs={6} md={3}>
                <div className="glass-ultra p-4 text-center">
                  <div className="fs-1 mb-2">{stat.icon}</div>
                  <div className="fs-2 fw-bold neon-text">{stat.value}</div>
                  <div className="small text-white-50">{stat.label}</div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Section */}
      <section className="py-5" style={{ marginTop: '80px' }}>
        <Container>
          <div className="text-center mb-5 reveal">
            <h2 className="display-4 fw-bold mb-2">
              <span className="neon-text">🔥</span> Trending Now
            </h2>
            <p className="text-white-50 fs-5">Most loved by our customers</p>
          </div>
          <Row className="g-4">
            {featured.map((product, i) => (
              <Col key={product.id} md={6} lg={3} className="reveal" style={{ animationDelay: `${i * 0.1}s` }}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <div className="section-divider" />

      {/* All Products */}
      <section id="products" className="py-5">
        <Container>
          <div className="text-center mb-5 reveal">
            <h2 className="display-4 fw-bold mb-2">
              <span className="neon-text">🎯</span> Explore Collection
            </h2>
            <p className="text-white-50 fs-5">Find exactly what you need</p>
          </div>
          
          <div className="reveal">
            <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
          </div>

          <Row className="g-4">
            {filteredProducts.map((product, index) => (
              <Col key={product.id} sm={6} lg={4} xl={3} 
                className="reveal"
                style={{ transitionDelay: `${index * 0.05}s` }}>
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>

          {filteredProducts.length === 0 && (
            <div className="text-center py-5 reveal">
              <div className="display-1 mb-4">🔍</div>
              <h3 className="fw-bold">No products found</h3>
              <p className="text-white-50">Try a different search or category</p>
            </div>
          )}
        </Container>
      </section>

      {/* Newsletter */}
      <section className="py-5 my-5">
        <Container>
          <div className="glass-ultra p-5 text-center reveal" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="display-5 fw-bold mb-3">📧 Stay Updated</h2>
            <p className="text-white-50 fs-5 mb-4">Get exclusive deals and new arrivals</p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="input-glow rounded-pill px-4 py-3"
                style={{ width: '350px', maxWidth: '100%' }}
              />
              <button className="btn-glow-primary rounded-pill px-5 py-3 fw-bold border-0">
                Subscribe ✉️
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="footer-wave pt-5" style={{ background: 'linear-gradient(180deg, #1a1a3e 0%, #0f0f23 100%)' }}>
        <Container className="text-center py-5">
          <h3 className="fw-bold mb-3 display-6">
            <span className="neon-text">🛍️ LUXE STORE</span>
          </h3>
          <p className="text-white-50 mb-4">Premium products for premium people</p>
          <div className="d-flex justify-content-center gap-4 mb-4">
            {['📱 Instagram', '💻 Twitter', '⌚ Facebook', '📷 TikTok'].map((social, i) => (
              <button key={i} className="cat-pill px-4 py-2 rounded-pill border-0 text-white-50 hover-text-white transition-all">
                {social}
              </button>
            ))}
          </div>
          <p className="small text-white-25">© 2024 Luxe Store. All rights reserved.</p>
        </Container>
      </footer>
    </div>
  );
}