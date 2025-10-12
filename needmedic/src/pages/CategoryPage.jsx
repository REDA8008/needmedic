import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProductsByCategory } from '../hooks/useProducts';
import './CategoryPage.css';

const CategoryPage = () => {
  const { category, subcategory } = useParams();
  const { products: filteredProducts, loading, error } = useProductsByCategory(category, subcategory);

  const getTitle = () => {
    if (subcategory) {
      return `${subcategory.charAt(0).toUpperCase() + subcategory.slice(1)} ${category?.charAt(0).toUpperCase() + category?.slice(1)}`;
    }
    return category?.charAt(0).toUpperCase() + category?.slice(1);
  };

  if (loading) {
    return (
      <div className="category-loading">
        <div className="category-loading-container">
          <div className="category-loading-content">
            <div className="category-spinner animate-spin"></div>
            <p className="category-loading-text">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="category-error">
        <div className="category-error-container">
          <div className="category-error-content">
            <p className="category-error-text">Error loading products: {error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="category-retry-button"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="category-page-container">
        <div className="category-header">
          <h1 className="category-page-title">
            {getTitle()}
          </h1>
          <p className="category-count">
            {filteredProducts.length} products found
          </p>
        </div>

        {category === 'medicine' && !subcategory && (
          <div className="category-filter-box">
            <div className="filter-card">
              <h2 className="filter-title">Browse Medicine by Type</h2>
              <div className="filter-grid">
                <a
                  href="/medicine/prescribed"
                  className="filter-link"
                >
                  <h3 className="filter-link-title">Prescribed Medicine</h3>
                  <p className="filter-link-description">Requires valid prescription</p>
                </a>
                <a
                  href="/medicine/over-the-counter"
                  className="filter-link"
                >
                  <h3 className="filter-link-title">Over-the-counter</h3>
                  <p className="filter-link-description">Available without prescription</p>
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="category-products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="category-empty">
            <p className="category-empty-text">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
