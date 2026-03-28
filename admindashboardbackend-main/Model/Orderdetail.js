const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  order_id: { type: String, required: true, unique: true },
  buyer_name: { type: String, required: true },
  buyer_address: { type: String },
  status: { type: String, enum: ['completed', 'pending', 'ongoing', 'Rejected', 'rejected'], default: 'pending' },
  buy_product_type: { type: String },
  buy_product_name: { type: String },
  count: { type: Number, default: 1 },
  amount: { type: Number, default: 0 },
  date: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('orderdetail', orderSchema);
