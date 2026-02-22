import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Electronics', 'Fashion', 'Sports', 'Home & Kitchen'];
const sortOptions = ['Default', 'Price: Low to High', 'Price: High to Low', 'Top Rated', 'Most Reviews'];

const Products = () => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Default');
  const [maxPrice, setMaxPrice] = useState(300);
  const [filtered, setFiltered] = useState(products);

  const searchQuery = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category') || '';
  const badgeParam = searchParams.get('badge') || '';

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    let result = [...products];

    // Search filter
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Badge filter
    if (badgeParam) {
      result = result.filter((p) => p.badge === badgeParam);
    }

    // Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Sort
    if (sortBy === 'Price: Low to High') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'Price: High to Low') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'Top Rated') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'Most Reviews') result.sort((a, b) => b.reviews - a.reviews);

    setFiltered(result);
  }, [searchQuery, selectedCategory, badgeParam, maxPrice, sortBy]);

  return (
    <div className="py-5" style={{ minHeight: '80vh' }}>
      <div className="container">
        <div className="mb-4">
          <h2 className="section-title">
            {searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
          </h2>
          <p className="text-muted">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>
        </div>

        <div className="row g-4">
          {/* ===== Sidebar Filters ===== */}
          <div className="col-lg-3">
            <div className="card border-0 shadow-sm rounded-3 p-3 sticky-top" style={{ top: 80 }}>
              <h6 className="fw-bold mb-3">
                <i className="bi bi-funnel me-2" style={{ color: '#f97316' }}></i>Filters
              </h6>

              {/* Category */}
              <div className="mb-4">
                <label className="form-label fw-semibold small text-muted text-uppercase">Category</label>
                {categories.map((cat) => (
                  <div key={cat} className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="category"
                      id={cat}
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                    />
                    <label className="form-check-label" htmlFor={cat}>
                      {cat}
                    </label>
                  </div>
                ))}
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="form-label fw-semibold small text-muted text-uppercase">
                  Max Price: <span style={{ color: '#f97316' }}>${maxPrice}</span>
                </label>
                <input
                  type="range"
                  className="form-range"
                  min={10}
                  max={300}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  style={{ accentColor: '#f97316' }}
                />
                <div className="d-flex justify-content-between small text-muted">
                  <span>$10</span>
                  <span>$300</span>
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="form-label fw-semibold small text-muted text-uppercase">Sort By</label>
                <select
                  className="form-select form-select-sm"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  {sortOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <button
                className="btn btn-outline-secondary btn-sm mt-4 w-100"
                onClick={() => {
                  setSelectedCategory('All');
                  setMaxPrice(300);
                  setSortBy('Default');
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* ===== Product Grid ===== */}
          <div className="col-lg-9">
            {filtered.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-search fs-1 text-muted"></i>
                <h4 className="mt-3 text-muted">No products found</h4>
                <p className="text-muted">Try adjusting your filters or search term.</p>
              </div>
            ) : (
              <div className="row g-4">
                {filtered.map((product) => (
                  <div key={product.id} className="col-6 col-md-4">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
