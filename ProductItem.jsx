import React from 'react';

function ProductItem({ product, onAddToCart }) {
  return (
    <div className="product-item">
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>
      <button onClick={() => onAddToCart(product._id)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductItem;