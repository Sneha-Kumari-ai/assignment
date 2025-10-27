import React from 'react';
import ProductItem from './ProductItem';

function ProductList({ products, onAddToCart }) {
  return (
    <div className="product-grid">
      <h2>Products</h2>
      {products.map(product => (
        <ProductItem 
          key={product._id} 
          product={product} 
          onAddToCart={onAddToCart} 
        />
      ))}
    </div>
  );
}

export default ProductList;