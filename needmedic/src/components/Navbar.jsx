import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Pill, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, signOut } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            <Pill className="navbar-logo-icon" />
            <span className="navbar-logo-text">PharmaCare</span>
          </Link>

          <div className="navbar-menu">
            <Link to="/" className="navbar-link">Home</Link>
            <Link to="/category/medicine" className="navbar-link">Medicine</Link>
            <Link to="/category/vitamins" className="navbar-link">Vitamins</Link>
            <Link to="/category/supplements" className="navbar-link">Supplements</Link>

            <div className="navbar-divider">
              {user ? (
                <div className="navbar-user">
                  <span className="navbar-user-email">{user.email}</span>
                  <button onClick={signOut} className="navbar-signout">Sign Out</button>
                </div>
              ) : (
                <Link to="/auth" className="navbar-signin">
                  <User className="navbar-signin-icon" />
                  <span className="navbar-signin-text">Sign In</span>
                </Link>
              )}

              <Link to="/cart" className="navbar-cart">
                <ShoppingCart className="navbar-cart-icon" />
                {totalItems > 0 && (
                  <span className="navbar-cart-badge">{totalItems}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
