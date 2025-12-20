const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide name"],
    trim: true
  },
  email: {
    type: String,
    required: [true, "Please provide email"],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please provide valid email"]
  },
  password: {
    type: String,
    required: [true, "Please provide password"],
    minlength: 6,
    select: false
  },
  phone: {
    type: String,
    required: [true, "Please provide phone number"]
  },
  address: {
    type: String,
    required: [true, "Please provide address"]
  },
  city: {
    type: String,
    required: [true, "Please provide city"]
  },
  pincode: {
    type: String,
    required: [true, "Please provide pincode"]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("User", userSchema);
