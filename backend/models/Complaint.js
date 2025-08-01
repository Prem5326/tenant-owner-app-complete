const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  tenant: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  description: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Complaint", complaintSchema);