import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h5>ShopZone</h5>
            <p style={{ fontSize: '0.9rem' }}>
              Your one-stop destination for quality products at unbeatable prices. We deliver happiness, every day.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#!" className="text-warning fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#!" className="text-warning fs-5"><i className="bi bi-twitter-x"></i></a>
              <a href="#!" className="text-warning fs-5"><i className="bi bi-instagram"></i></a>
              <a href="#!" className="text-warning fs-5"><i className="bi bi-youtube"></i></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Shop</h5>
            <Link to="/products">All Products</Link>
            <Link to="/products?category=Electronics">Electronics</Link>
            <Link to="/products?category=Fashion">Fashion</Link>
            <Link to="/products?category=Sports">Sports</Link>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Account</h5>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
            <Link to="/cart">My Cart</Link>
            <Link to="/admin">Admin Panel</Link>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5>Newsletter</h5>
            <p style={{ fontSize: '0.9rem' }}>Subscribe for exclusive deals and new arrivals.</p>
            <div className="input-group mt-2">
              <input
                type="email"
                className="form-control"
                placeholder="Your email address"
              />
              <button className="btn btn-orange">Subscribe</button>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(255,255,255,0.15)', marginTop: '2rem' }} />
        <div className="text-center" style={{ fontSize: '0.85rem', opacity: 0.6 }}>
          &copy; {new Date().getFullYear()} ShopZone. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
