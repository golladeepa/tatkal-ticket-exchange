const mongoose = require("mongoose");

const confirmedTicketSchema = new mongoose.Schema({
  from: String,
  to: String,
  date: String,
  seats: Number,
  amount: Number,
  buyerName: String,
  sellerName: String,
  status: {
    type: String,
    default: "CONFIRMED"
  }
}, { timestamps: true });

module.exports = mongoose.model("ConfirmedTicket", confirmedTicketSchema);
