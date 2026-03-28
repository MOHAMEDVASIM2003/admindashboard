const mongoose = require('mongoose');

const teamDetailSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  dept: { type: String, required: true },
  avatar: { type: String, required: true },
  color: { type: String, default: '#3b82f6' },
  projects: { type: Number, default: 0 },
  tasks: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('teamdetail', teamDetailSchema);
