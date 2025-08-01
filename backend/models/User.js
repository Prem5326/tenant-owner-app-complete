const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: String, // "owner" or "tenant"
  email: String,
  phoneNumber: String,
  rentPaid: { type: Boolean, default: false },
  notifications: [String]
});


module.exports = mongoose.model("User", userSchema);