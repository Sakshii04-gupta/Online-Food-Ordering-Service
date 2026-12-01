const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  // Unique Order ID
  orderId: {
    type: String,
    unique: true
  },

  // Customer Details
  name: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  // Ordered Food Items
  items: [
    {
      foodItem: {
        type: String,
        required: true
      },

      quantity: {
        type: Number,
        required: true
      }
    }
  ],

  // Payment Details
  paymentMethod: {
    type: String,
    default: "COD"
  },

  paymentStatus: {
    type: String,
    default: "Pending"
  },

  // Order Status
  status: {
    type: String,
    default: "Pending"
  },

  // Order Time
  date: {
    type: Date,
    default: Date.now
  },

  // Completion Time
  completedAt: {
    type: Date
  }

});

module.exports =
  mongoose.models.Order ||
  mongoose.model("Order", orderSchema);