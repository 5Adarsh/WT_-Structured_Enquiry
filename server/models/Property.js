const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price must be a positive number'],
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
  },
  propertyType: {
    type: String,
    required: [true, 'Property type is required'],
    enum: ['Apartment', 'House', 'Plot', 'Commercial'],
  },
  status: {
    type: String,
    required: [true, 'Status is required'],
    enum: ['Available', 'Sold', 'Rented'],
    default: 'Available',
  },
  area: {
    type: Number,
    min: [0, 'Area must be a positive number'],
  },
  images: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Property', propertySchema);
