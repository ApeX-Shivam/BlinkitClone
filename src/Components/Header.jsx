import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartTotal = 0 }) => {
  return (
    <header className="site-header">
      <div className="header-brand">
        <Link className="logo" to="/">
          Blinkit
        </Link>
        <span className="location-chip">Deliver to Bangalore</span>
      </div>

      <div className="search-bar">
        <input type="text" placeholder='Search for groceries, snacks, dairy…' aria-label="Search products" />
      </div>

      <div className="header-actions">
        <Link to="/login" className="login-button">
          Login
        </Link>
        <Link to="/cart" className="cart-button">
          Cart ({cartTotal})
        </Link>
      </div>
    </header>
  );
};

export default Header;
