const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema({

  title: String,

  category: String,

  description: String,

  image: String,

  rating: {
    type: Number,
    default: 0
  },

  bookings: {
    type: Number,
    default: 0
  },

  providerId: String,    // ← NEW: ID of the provider who added this service

  providerName: String   // ← NEW: name of the provider (for display)

});

module.exports = mongoose.model("Service", ServiceSchema);