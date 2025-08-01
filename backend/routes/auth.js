const express = require("express");
const router = express.Router();
const User = require("../models/User");
router.post("/signup", async (req, res) => {
  const { username, password, role, phoneNumber, email } = req.body;

  const existing = await User.findOne({ username });
  if (existing) return res.status(400).json({ message: "Username taken" });

  const user = new User({ username, password, role, phoneNumber, email, rentPaid: false, notifications: [] });
  await user.save();

  res.status(201).json({ message: "User registered", userId: user._id, role: user.role });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  console.log("Login Attempt ->", username, password);

  const user = await User.findOne({ username, password });
  console.log("User found:", user);

  if (!user) return res.status(401).send("Invalid credentials");
  res.json({ role: user.role, userId: user._id });
});


module.exports = router;