// src/App.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';

// Set the base URL for your API
const API = axios.create({ baseURL: 'http://localhost:5001/api' });

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  // --- Data Fetching ---
  const fetchProducts = async () => {
    const { data } = await API.get('/products');
    setProducts(data);
  };

  const fetchCart = async () => {
    const { data } = await API.get('/cart');
    setCart(data.items);
    setCartTotal(data.total);
  };

  // Fetch data on initial load
  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  // --- Event Handlers ---
  const handleAddToCart = async (productId) => {
    // Simple add: just add 1. 
    // A better implementation would check cart first.
    try {
      await API.post('/cart', { productId: productId, qty: 1 });
      fetchCart(); // Re-fetch cart to update
    } catch (err) {
      console.error('Error adding to cart:', err);
    }
  };

  const handleRemoveFromCart = async (cartItemId) => {
    try {
      await API.delete(`/cart/${cartItemId}`);
      fetchCart(); // Re-fetch cart
    } catch (err) {
      console.error('Error removing from cart:', err);
    }
  };

  const handleCheckout = async (customerDetails) => {
    try {
      const { data } = await API.post('/checkout', { 
        cartItems: cart, 
        customer: customerDetails 
      });
      setReceipt(data.receipt); // Show receipt
      setShowCheckout(false); // Close form
      fetchCart(); // Clear cart in UI
    } catch (err) {
      console.error('Error during checkout:', err);
    }
  };

  return (
    <div className="container">
      <h1>Vibe Commerce</h1>

      {receipt && (
        <div className="receipt">
          <h3>Checkout Successful!</h3>
          <p>Total Paid: ${receipt.total.toFixed(2)}</p>
          <p>Order Time: {new Date(receipt.timestamp).toLocaleString()}</p>
          <button onClick={() => setReceipt(null)}>Close</button>
        </div>
      )}

      <div className="main-layout">
        <ProductList products={products} onAddToCart={handleAddToCart} />
        <Cart 
          cartItems={cart} 
          total={cartTotal} 
          onRemove={handleRemoveFromCart}
          onCheckout={() => setShowCheckout(true)} 
        />
      </div>

      {showCheckout && (
        <CheckoutModal
          onClose={() => setShowCheckout(false)}
          onSubmit={handleCheckout}
        />
      )}
    </div>
  );
}

export default App;