const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Complaint = require("../models/Complaint");

router.post("/complaint", async (req, res) => {
  const { tenantId, description } = req.body;
  const complaint = new Complaint({ tenant: tenantId, description });
  await complaint.save();
  res.send("Complaint submitted");
});

router.post("/pay-rent", async (req, res) => {
  const { tenantId } = req.body;
  const tenant = await User.findById(tenantId);
  tenant.rentPaid = true;
  await tenant.save();
  res.send("Rent paid");
});

module.exports = router;