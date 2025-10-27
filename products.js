const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// --- Mock Data (for seeding) ---
const mockProducts = [
  { name: 'Classic Tee', price: 25.00 },
  { name: 'Denim Jeans', price: 70.00 },
  { name: 'Leather Jacket', price: 150.00 },
  { name: 'Sneakers', price: 90.00 },
  { name: 'Beanie', price: 15.00 }
];

// --- Seed Database (Run once) ---
// You can run this by visiting /api/seed in your browser
router.get('/seed', async (req, res) => {
  await Product.deleteMany({}); // Clear existing products
  const seededProducts = await Product.insertMany(mockProducts);
  res.json(seededProducts);
});

// GET /api/products
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;