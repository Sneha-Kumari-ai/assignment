const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProductSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  // You can add more fields like image, description
  // image: { type: String } 
});

module.exports = mongoose.model('Product', ProductSchema);