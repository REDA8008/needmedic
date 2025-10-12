import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';
import './ProductPage.css';

const ProductPage = () => {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const { addToCart } = useCart();

  if (loading) {
    return (
      <div className="product-loading">
        <div className="product-loading-content">
          <div className="product-spinner animate-spin"></div>
          <p className="product-loading-text">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-error">
        <div className="product-error-content">
          <h1 className="product-error-title">
            {error ? `Error: ${error}` : 'Product not found'}
          </h1>
          <Link
            to="/"
            className="product-error-link"
          >
            Return to home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      ...product,
      id: product._id || product.id
    });
  };

  return (
    <div className="product-page">
      <div className="product-page-container">
        {/* Breadcrumb */}
        <div className="product-breadcrumb">
          <Link
            to="/"
            className="product-back-link"
          >
            <ArrowLeft className="product-back-icon" />
            <span>Back to products</span>
          </Link>
        </div>

        <div className="product-details-card">
          <div className="product-details-grid">
            {/* Product Image */}
            <div className="product-image-container">
              <img
                src={product.image}
                alt={product.name}
                className="product-main-image"
              />
              {product.subcategory && (
                <span className="product-badge-overlay">
                  {product.subcategory === 'prescribed' ? 'Prescription Required' : 'Over-the-counter'}
                </span>
              )}
            </div>

            {/* Product Details */}
            <div className="product-info-section">
              <div>
                <div>
                  <span className="product-category-badge">
                    {product.category}
                  </span>
                </div>
                
                <h1 className="product-name">
                  {product.name}
                </h1>
                
                <div className="product-dosage-info">
                  <span className="product-dosage-label">Dosage:</span> {product.dosage} • 
                  <span className="product-dosage-label"> Quantity:</span> {product.quantity}
                </div>

                <div className="product-rating">
                  <div className="product-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`product-star ${i < 4 ? 'filled' : 'empty'}`}
                      />
                    ))}
                  </div>
                  <span className="product-rating-text">(4.2 out of 5)</span>
                </div>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-price">
                  {product.price} {product.currency || 'MAD'}
                </div>

                <div>
                  <span className={`product-stock-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              <div className="product-actions">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`product-add-button ${product.inStock ? 'available' : 'disabled'}`}
                >
                  <ShoppingCart className="product-add-button-icon" />
                  <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                </button>

                {product.subcategory === 'prescribed' && (
                  <div className="product-prescription-notice">
                    <p className="product-prescription-text">
                      <strong>Prescription Required:</strong> This medication requires a valid prescription from a licensed healthcare provider.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="product-additional-info">
          <h2 className="product-additional-title">Additional Information</h2>
          <div className="product-additional-grid">
            <div>
              <h3 className="product-info-block-title">Usage Instructions</h3>
              <p className="product-info-block-text">
                Follow the dosage instructions provided by your healthcare provider or as indicated on the packaging. Do not exceed the recommended dose.
              </p>
            </div>
            <div>
              <h3 className="product-info-block-title">Storage</h3>
              <p className="product-info-block-text">
                Store in a cool, dry place away from direct sunlight. Keep out of reach of children.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
