const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: String,
  type: {
    type: String,
    enum: ['signal', 'indicator', 'strategy'],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  currency: { type: String, default: 'USD' },
  subscriptionType: {
    type: String,
    enum: ['one-time', 'monthly', 'yearly'],
    default: 'one-time',
  },
  category: String,
  asset: { type: String, enum: ['forex', 'crypto', 'stocks', 'commodities'] },
  platform: { type: String, enum: ['tradingview', 'metatrader', 'custom'] },
  performance: {
    winRate: Number,
    roi: Number,
    maxDrawdown: Number,
    sharpeRatio: Number,
  },
  image: String,
  rating: { type: Number, default: 0 },
  reviews: Number,
  downloads: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: Date,
});

module.exports = mongoose.model('Product', ProductSchema);
