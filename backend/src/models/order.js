const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  items: [
    {
      foodId: mongoose.Schema.Types.ObjectId,
      name: String,
      price: Number,
      quantity: Number,
      total: Number
    }
  ],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  deliveryAddress: {
    type: String,
    required: true
  },
  deliveryCity: {
    type: String,
    required: true
  },
  deliveryPincode: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"],
    default: "Pending"
  },
  paymentMethod: {
    type: String,
    enum: ["Cash", "Card", "UPI"],
    default: "Cash"
  },
  deliveryTime: {
    type: String,
    default: "30-40 mins"
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);
