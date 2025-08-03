const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  customer: String,
  items: [
    {
      brand: String,
      price: Number,
      cost: Number,
      quantity: Number,
    },
  ],
  date: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Sale', saleSchema);

