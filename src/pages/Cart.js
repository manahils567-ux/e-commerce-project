import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = cartTotal > 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const grandTotal = cartTotal + shipping + tax;

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="container py-5 text-center" style={{ minHeight: '70vh' }}>
        <div
          className="mx-auto rounded-circle d-flex align-items-center justify-content-center mb-4"
          style={{ width: 100, height: 100, background: '#dcfce7' }}
        >
          <i className="bi bi-check-lg" style={{ fontSize: '3rem', color: '#16a34a' }}></i>
        </div>
        <h2 className="fw-bold mb-2">Order Placed Successfully!</h2>
        <p className="text-muted mb-4">Thank you for your purchase. You'll receive a confirmation email shortly.</p>
        <Link to="/products" className="btn btn-orange btn-lg px-5">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center" style={{ minHeight: '70vh' }}>
        <i className="bi bi-cart-x" style={{ fontSize: '5rem', color: '#d1d5db' }}></i>
        <h3 className="mt-4 fw-bold text-muted">Your cart is empty</h3>
        <p className="text-muted mb-4">Browse our products and add some items to get started!</p>
        <Link to="/products" className="btn btn-orange btn-lg px-5">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="py-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h2 className="section-title">
            Shopping Cart
            <span
              className="badge ms-3 rounded-pill"
              style={{ background: '#f97316', fontSize: '1rem', verticalAlign: 'middle' }}
            >
              {cartCount} item{cartCount !== 1 ? 's' : ''}
            </span>
          </h2>
          <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
            <i className="bi bi-trash me-1"></i>Clear Cart
          </button>
        </div>

        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item d-flex align-items-center gap-3 flex-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: 90, height: 90, objectFit: 'cover', borderRadius: 10 }}
                />

                <div className="flex-grow-1">
                  <small className="text-muted">{item.category}</small>
                  <h6 className="mb-1 fw-semibold">{item.name}</h6>
                  <span className="price-tag">${item.price.toFixed(2)}</span>
                </div>

                <div className="d-flex align-items-center border rounded-3 overflow-hidden">
                  <button
                    className="btn btn-sm px-2"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <i className="bi bi-dash"></i>
                  </button>
                  <span className="px-3 fw-bold">{item.quantity}</span>
                  <button
                    className="btn btn-sm px-2"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <i className="bi bi-plus"></i>
                  </button>
                </div>

                <div className="fw-bold" style={{ minWidth: 70, textAlign: 'right' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>

                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="cart-summary">
              <h5 className="fw-bold mb-4">Order Summary</h5>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal ({cartCount} items)</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span className={shipping === 0 ? 'text-success' : ''}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              {shipping > 0 && (
                <div className="alert alert-warning py-2 small mb-3">
                  Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more for free shipping!
                </div>
              )}

              <hr />
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-5" style={{ color: '#f97316' }}>
                  ${grandTotal.toFixed(2)}
                </span>
              </div>

              {/* Promo Code */}
              <div className="mb-4">
                <div className="input-group">
                  <input className="form-control" type="text" placeholder="Promo code" />
                  <button className="btn btn-outline-secondary">Apply</button>
                </div>
              </div>

              <button className="btn btn-orange w-100 py-2 fw-bold" onClick={handleCheckout}>
                <i className="bi bi-credit-card me-2"></i>Proceed to Checkout
              </button>

              <Link to="/products" className="btn btn-outline-secondary w-100 mt-2">
                <i className="bi bi-arrow-left me-1"></i>Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
