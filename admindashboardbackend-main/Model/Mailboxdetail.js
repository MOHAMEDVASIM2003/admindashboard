const mongoose = require('mongoose');

const EmailSchema = new mongoose.Schema({
  from: String,
  to: String,
  subject: String,
  date: Date,
  text: String,
  label: String,
  starred: Boolean,
  messageId: String // Added for duplicate checking
});

const Email = mongoose.model('email', EmailSchema);

module.exports = Email;