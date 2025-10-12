import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, Heart, Shield } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import './HomePage.css';

const HomePage = () => {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 6);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner animate-spin"></div>
          <p className="loading-text">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <p className="error-text">Error loading products: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="retry-button"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <h1 className="hero-title">
            Your Health, Our Priority
          </h1>
          <p className="hero-subtitle">
            Find the medicine, vitamins, and supplements you need from the comfort of your home.
          </p>
          <Link
            to="/medicine"
            className="hero-button"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-container">
          <h2 className="section-title">
            Shop by Category
          </h2>
          
          <div className="categories-grid">
            <Link to="/medicine" className="category-card">
              <div className="category-icon-wrapper blue">
                <Pill className="category-icon blue" />
              </div>
              <h3 className="category-title">
                Medicine
              </h3>
              <p className="category-description">
                Prescribed and over-the-counter medications for all your health needs.
              </p>
              <div className="category-badges">
                <span className="category-badge blue">
                  Prescribed
                </span>
                <span className="category-badge green">
                  OTC
                </span>
              </div>
            </Link>

            <Link to="/vitamins" className="category-card">
              <div className="category-icon-wrapper green">
                <Heart className="category-icon green" />
              </div>
              <h3 className="category-title">
                Vitamins
              </h3>
              <p className="category-description">
                Essential vitamins to support your daily health and wellness routine.
              </p>
            </Link>

            <Link to="/supplements" className="category-card">
              <div className="category-icon-wrapper purple">
                <Shield className="category-icon purple" />
              </div>
              <h3 className="category-title">
                Supplements
              </h3>
              <p className="category-description">
                High-quality supplements to enhance your health and performance.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-container">
          <h2 className="section-title">
            Featured Products
          </h2>
          
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="view-all-container">
            <Link
              to="/medicine"
              className="view-all-button"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
