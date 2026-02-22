import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-exclamation-circle fs-1 text-muted"></i>
        <h3 className="mt-3">Product not found</h3>
        <Link to="/products" className="btn btn-orange mt-3">Back to Products</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const stars = Array.from({ length: 5 }, (_, i) => (
    <i
      key={i}
      className={`bi ${i < Math.floor(product.rating) ? 'bi-star-fill' : i < product.rating ? 'bi-star-half' : 'bi-star'} rating-star fs-5`}
    ></i>
  ));

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="py-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-4">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/products">Products</Link></li>
            <li className="breadcrumb-item active">{product.name}</li>
          </ol>
        </nav>

        <div className="row g-5 align-items-start">
          {/* Image */}
          <div className="col-lg-5">
            <div className="position-relative">
              <img src={product.image} alt={product.name} className="product-detail-img" />
              {discount > 0 && (
                <span
                  className="badge position-absolute top-0 end-0 m-3 fs-6"
                  style={{ background: '#f97316' }}
                >
                  -{discount}%
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="col-lg-7">
            <span className="badge mb-2" style={{ background: '#1e3a5f' }}>{product.category}</span>
            <h1 className="fw-bold mb-2">{product.name}</h1>

            <div className="d-flex align-items-center gap-2 mb-3">
              {stars}
              <span className="text-muted">({product.reviews} reviews)</span>
            </div>

            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="fs-2 fw-bold" style={{ color: '#f97316' }}>
                ${product.price.toFixed(2)}
              </span>
              {discount > 0 && (
                <span className="text-muted fs-5 text-decoration-line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-muted mb-4" style={{ lineHeight: 1.8 }}>{product.description}</p>

            {/* Features */}
            <div className="mb-4">
              <h6 className="fw-bold mb-2">Key Features:</h6>
              <ul className="list-unstyled">
                {product.features.map((f) => (
                  <li key={f} className="mb-1">
                    <i className="bi bi-check-circle-fill me-2" style={{ color: '#22c55e' }}></i>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stock */}
            <div className="mb-4">
              <span
                className={`badge fs-6 ${product.stock > 0 ? 'bg-success' : 'bg-danger'}`}
              >
                {product.stock > 0 ? `✓ In Stock (${product.stock} left)` : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity + Add */}
            <div className="d-flex flex-wrap gap-3 align-items-center">
              <div className="d-flex align-items-center border rounded-3 overflow-hidden">
                <button
                  className="btn px-3 py-2"
                  style={{ borderRadius: 0 }}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <i className="bi bi-dash"></i>
                </button>
                <span className="px-4 fw-bold">{qty}</span>
                <button
                  className="btn px-3 py-2"
                  style={{ borderRadius: 0 }}
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                >
                  <i className="bi bi-plus"></i>
                </button>
              </div>

              <button
                className="btn btn-orange px-4 py-2 flex-grow-1"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {added ? (
                  <><i className="bi bi-check-lg me-2"></i>Added!</>
                ) : (
                  <><i className="bi bi-cart-plus me-2"></i>Add to Cart</>
                )}
              </button>

              <button
                className="btn btn-outline-secondary px-3 py-2"
                onClick={() => navigate('/cart')}
              >
                <i className="bi bi-bag-check me-1"></i>Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-5 pt-4 border-top">
            <h3 className="section-title mb-4">Related Products</h3>
            <div className="row g-4">
              {related.map((p) => (
                <div key={p.id} className="col-6 col-md-4 col-lg-3">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
