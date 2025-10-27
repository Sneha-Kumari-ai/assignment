const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// GET /api/cart
router.get('/cart', async (req, res) => {
  try {
    const items = await CartItem.find();
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.json({ items, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/cart
router.post('/cart', async (req, res) => {
  const { productId, qty } = req.body;

  try {
    // Find the product details
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if item is already in cart
    let cartItem = await CartItem.findOne({ productId: productId });

    if (cartItem) {
      // Update quantity
      cartItem.quantity = qty;
      await cartItem.save();
    } else {
      // Add new item to cart
      cartItem = new CartItem({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: qty
      });
      await cartItem.save();
    }
    res.status(201).json(cartItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/cart/:id
// We'll use the CartItem's own _id
router.delete('/cart/:id', async (req, res) => {
  try {
    const deletedItem = await CartItem.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not in cart' });
    }
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/checkout
router.post('/checkout', async (req, res) => {
  const { cartItems } = req.body; // You can also just fetch from DB

  // Calculate total again on the server for security
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Clear the cart
  await CartItem.deleteMany({});

  // Return mock receipt
  res.json({
    success: true,
    message: 'Checkout successful!',
    receipt: {
      total: total,
      items: cartItems.length,
      timestamp: new Date().toISOString()
    }
  });
});

module.exports = router;