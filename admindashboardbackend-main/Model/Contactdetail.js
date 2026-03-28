const mongoose = require('mongoose');

const contactDetailSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  avatar: { type: String, required: true },
  color: { type: String, default: '#3b82f6' },
}, { timestamps: true });

module.exports = mongoose.model('contactdetail', contactDetailSchema);
