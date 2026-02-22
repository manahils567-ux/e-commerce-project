import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const stars = Array.from({ length: 5 }, (_, i) => (
    <i
      key={i}
      className={`bi ${i < Math.floor(product.rating) ? 'bi-star-fill' : i < product.rating ? 'bi-star-half' : 'bi-star'} rating-star`}
      style={{ fontSize: '0.8rem' }}
    ></i>
  ));

  return (
    <div className="card product-card h-100">
      <div className="position-relative">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} />
        </Link>
        {product.badge && (
          <span
            className="badge position-absolute top-0 start-0 m-2"
            style={{ background: product.badge === 'Sale' ? '#f97316' : '#ef4444', fontSize: '0.75rem' }}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        <small className="text-muted mb-1">{product.category}</small>
        <Link to={`/products/${product.id}`} className="text-dark">
          <h6 className="card-title fw-semibold mb-1">{product.name}</h6>
        </Link>

        <div className="d-flex align-items-center gap-1 mb-2">
          {stars}
          <small className="text-muted ms-1">({product.reviews})</small>
        </div>

        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="price-tag">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <span className="text-muted text-decoration-line-through" style={{ fontSize: '0.85rem' }}>
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <div className="mt-auto d-flex gap-2">
          <button
            className="btn btn-orange btn-sm flex-grow-1"
            onClick={() => addToCart(product)}
          >
            <i className="bi bi-cart-plus me-1"></i>Add to Cart
          </button>
          <Link to={`/products/${product.id}`} className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-eye"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
