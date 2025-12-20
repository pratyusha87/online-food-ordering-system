const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide food name"],
    trim: true
  },
  description: {
    type: String,
    required: [true, "Please provide food description"]
  },
  price: {
    type: Number,
    required: [true, "Please provide price"],
    min: [0, "Price cannot be negative"]
  },
  category: {
    type: String,
    required: [true, "Please provide category"],
    enum: ["Breakfast", "Lunch", "Dinner", "Dessert", "Beverages", "Snacks"],
    default: "Lunch"
  },
  image: {
    type: String,
    required: [true, "Please provide image URL"]
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  availability: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Food", foodSchema);
