// models/productdetail.js

const mongoose = require('mongoose');

const productDetailSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  brand: {
    type: String,
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  piece: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  selectedColor: {
    type: Array,
    required: true
  },
  rating:{
    type:Number,
    required:true
  },
  favorites:{
    type:Boolean,
    default:false,
    
  },
  image: {
    type: String, // or Buffer if storing images as binary
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('productdetail', productDetailSchema);
