const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  console.log("Login Attempt ->", username, password);

  const user = await User.findOne({ username, password });
  console.log("User found:", user);

  if (!user) return res.status(401).send("Invalid credentials");
  res.json({ role: user.role, userId: user._id });
});


module.exports = router;