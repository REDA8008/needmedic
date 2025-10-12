import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const { items, totalPrice, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <div className="cart-empty-section">
            <ShoppingBag className="cart-empty-icon" />
            <h2 className="cart-empty-title">Your cart is empty</h2>
            <p className="cart-empty-text">Add some products to get started.</p>
            <Link
              to="/"
              className="cart-empty-button"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>

        <div className="cart-grid">
          {/* Cart Items */}
          <div className="cart-items-section">
            <div className="cart-items-card">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-content">
                    <img
                      src={item.image_url || item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />
                    
                    <div className="cart-item-details">
                      <h3 className="cart-item-name">
                        {item.name}
                      </h3>
                      <p className="cart-item-meta">
                        {item.dosage && `${item.dosage} • `}{item.quantity}
                      </p>
                      <span className="cart-item-price">
                        {item.price} {item.currency || 'MAD'}
                      </span>
                    </div>

                    <div className="cart-item-controls">
                      <button
                        onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                        className="cart-quantity-button"
                      >
                        <Minus className="cart-quantity-icon" />
                      </button>

                      <span className="cart-quantity-display">
                        {item.cartQuantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                        className="cart-quantity-button"
                      >
                        <Plus className="cart-quantity-icon" />
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="cart-remove-button"
                      >
                        <Trash2 className="cart-remove-icon" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="cart-summary-section">
            <div className="cart-summary-card">
              <h2 className="cart-summary-title">Order Summary</h2>
              
              <div className="cart-summary-items">
                <div className="cart-summary-row">
                  <span className="cart-summary-label">Subtotal</span>
                  <span className="cart-summary-value">{totalPrice.toFixed(2)} MAD</span>
                </div>
                <div className="cart-summary-row">
                  <span className="cart-summary-label">Shipping</span>
                  <span className="cart-summary-value">50 MAD</span>
                </div>
                <div className="cart-summary-row">
                  <span className="cart-summary-label">Tax</span>
                  <span className="cart-summary-value">{(totalPrice * 0.2).toFixed(2)} MAD</span>
                </div>
                <div className="cart-summary-divider">
                  <div className="cart-summary-total">
                    <span className="cart-summary-total-label">Total</span>
                    <span className="cart-summary-total-value">
                      {(totalPrice + 50 + totalPrice * 0.2).toFixed(2)} MAD
                    </span>
                  </div>
                </div>
              </div>

              <button className="cart-checkout-button">
                Proceed to Checkout
              </button>

              <Link
                to="/"
                className="cart-continue-link"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
