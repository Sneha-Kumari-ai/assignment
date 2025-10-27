import React from 'react';

function Cart({ cartItems, total, onRemove, onCheckout }) {
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item._id} className="cart-item">
              <span>{item.name} (x{item.quantity})</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => onRemove(item._id)}>Remove</button>
            </div>
          ))}
          <hr />
          <div className="cart-total">
            <strong>Total:</strong>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <button className="checkout-btn" onClick={onCheckout}>
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;