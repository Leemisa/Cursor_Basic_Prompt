import React from 'react';
import './Header.css';

const Header = ({ cartCount, onCartClick, searchTerm, onSearchChange, selectedCategory, onCategoryChange }) => {
  const categories = ['all', 'electronics', 'clothing', 'books', 'home'];

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>ShopHub</h1>
        </div>
        
        <div className="search-section">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          
          <div className="category-filter">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => onCategoryChange(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="cart-icon" onClick={onCartClick}>
          <span className="cart-count">{cartCount}</span>
          🛒
        </div>
      </div>
    </header>
  );
};

export default Header; 