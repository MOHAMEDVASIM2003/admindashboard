const mongoose = require('mongoose');

const todoDetailSchema = new mongoose.Schema({
  text: { type: String, required: true },
  done: { type: Boolean, default: false },
  priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
}, { timestamps: true });

module.exports = mongoose.model('tododetail', todoDetailSchema);
