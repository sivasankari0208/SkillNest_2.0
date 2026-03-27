const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  serviceId: String,

  serviceName: String,

  userName: String,

  userId: String,

  providerId: String,   // ← NEW: links booking to the service provider

  flatNo: String,

  doorNo: String,

  date: Date,

  status: {
    type: String,
    enum: ["Pending", "Accepted", "Rejected", "Completed"],
    default: "Pending"
  }

});

module.exports = mongoose.model("Booking", bookingSchema);