import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      ...product,
      id: product._id || product.id
    });
  };

  return (
    <Link to={`/product/${product._id || product.id}`} className="product-card">
      <div className="product-card-container">
        <div className="product-card-image-wrapper">
          <img
            src={product.image}
            alt={product.name}
            className="product-card-image"
          />
          {product.subcategory && (
            <span className="product-card-badge">
              {product.subcategory === 'prescribed' ? 'Rx' : 'OTC'}
            </span>
          )}
        </div>
        
        <div className="product-card-content">
          <h3 className="product-card-title line-clamp-2">
            {product.name}
          </h3>
          
          <div className="product-card-meta">
            {product.dosage} • {product.quantity}
          </div>
          
          <p className="product-card-description line-clamp-2">
            {product.description}
          </p>
          
          <div className="product-card-footer">
            <span className="product-card-price">
              {product.price} {product.currency || 'MAD'}
            </span>
            
            <button
              onClick={handleAddToCart}
              className="product-card-button"
            >
              <ShoppingCart className="product-card-button-icon" />
              <span className="product-card-button-text">Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;