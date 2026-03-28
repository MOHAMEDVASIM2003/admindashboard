const mongoose = require('mongoose');

const invoiceDetailSchema = new mongoose.Schema({
  invoiceId: { type: String, required: true, unique: true },
  client: { type: String, required: true },
  date: { type: String, required: true },
  due: { type: String, required: true },
  items: [{
    description: { type: String, required: true },
    qty: { type: Number, required: true },
    price: { type: Number, required: true },
  }],
  amount: { type: Number, required: true },
  status: { type: String, enum: ['paid', 'pending', 'overdue'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('invoicedetail', invoiceDetailSchema);
