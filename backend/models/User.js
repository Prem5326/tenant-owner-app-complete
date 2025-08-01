const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: String,
  phoneNumber: String,
  rentPaid: Boolean,
  notifications: [String]
});

module.exports = mongoose.model("User", userSchema);