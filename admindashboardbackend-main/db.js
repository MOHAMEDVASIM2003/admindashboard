const mongoose = require('mongoose');
require('dotenv').config();

const url = process.env.MONGO_URI || 'mongodb://localhost:27017/Analyzer';

async function connectDB() {
  try {
    await mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB via Mongoose');
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}

module.exports = connectDB;