import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, onAddToCart }) => {
  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <div className="no-products">
          <h2>No products found</h2>
          <p>Try adjusting your search or category filter</p>
        </div>
      ) : (
        products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))
      )}
    </div>
  );
};

export default ProductGrid; 