import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const categories = ['Electronics', 'Fashion', 'Sports', 'Home & Kitchen'];

const Home = () => {
  const featured = products.slice(0, 8);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero-section">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <span
                className="badge mb-3 px-3 py-2"
                style={{ background: 'rgba(249,115,22,0.25)', color: '#f97316', fontSize: '0.9rem' }}
              >
                🔥 New Season Sale — Up to 40% Off
              </span>
              <h1>Discover Products You'll Love</h1>
              <p className="my-4">
                Shop thousands of top-quality products in electronics, fashion, sports, and more — all delivered straight to your door.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/products" className="btn btn-orange btn-lg px-4">
                  Shop Now <i className="bi bi-arrow-right ms-2"></i>
                </Link>
                <Link to="/products?badge=Sale" className="btn btn-outline-light btn-lg px-4">
                  View Deals
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center d-none d-lg-block">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format"
                alt="Shopping"
                style={{ borderRadius: 24, maxWidth: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Category Buttons ===== */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="section-title mx-auto">Shop by Category</h2>
          </div>
          <div className="row g-3 justify-content-center">
            {categories.map((cat) => (
              <div key={cat} className="col-6 col-md-3">
                <Link
                  to={`/products?category=${encodeURIComponent(cat)}`}
                  className="d-block text-center p-4 rounded-3 text-decoration-none"
                  style={{
                    background: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
                    color: 'white',
                    transition: 'transform 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                >
                  <i
                    className={`bi ${
                      cat === 'Electronics'
                        ? 'bi-laptop'
                        : cat === 'Fashion'
                        ? 'bi-bag'
                        : cat === 'Sports'
                        ? 'bi-trophy'
                        : 'bi-house'
                    } fs-2 mb-2 d-block`}
                    style={{ color: '#f97316' }}
                  ></i>
                  <span className="fw-semibold">{cat}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured Products ===== */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="btn btn-outline-orange">
              View All <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
          <div className="row g-4">
            {featured.map((product) => (
              <div key={product.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Banner ===== */}
      <section
        className="py-5"
        style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)', color: 'white' }}
      >
        <div className="container text-center">
          <h2 className="fw-bold fs-1 mb-3">Free Shipping on Orders Over $50</h2>
          <p className="fs-5 mb-4 opacity-90">Use code <strong>FREESHIP</strong> at checkout.</p>
          <Link to="/products" className="btn btn-light btn-lg px-5 fw-bold" style={{ color: '#f97316' }}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* ===== Why Us ===== */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title mx-auto">Why Choose ShopZone?</h2>
          </div>
          <div className="row g-4 text-center">
            {[
              { icon: 'bi-truck', title: 'Fast Delivery', desc: 'Get your order delivered in 2–5 business days.' },
              { icon: 'bi-shield-check', title: 'Secure Payments', desc: '100% safe and encrypted transactions.' },
              { icon: 'bi-arrow-counterclockwise', title: 'Easy Returns', desc: 'Hassle-free 30-day return policy.' },
              { icon: 'bi-headset', title: '24/7 Support', desc: 'Our team is always here to help you.' },
            ].map((item) => (
              <div key={item.title} className="col-6 col-md-3">
                <div className="p-4 rounded-3" style={{ background: '#f8f9fa' }}>
                  <i className={`bi ${item.icon} fs-1 mb-3 d-block`} style={{ color: '#f97316' }}></i>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
