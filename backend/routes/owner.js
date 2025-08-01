const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Complaint = require("../models/Complaint");
const nodemailer = require("nodemailer");
const { sendWhatsAppMessage } = require("../utils/whatsapp");

router.get("/complaints", async (req, res) => {
  const complaints = await Complaint.find().populate("tenant");
  res.json(complaints);
});

router.get("/tenants", async (req, res) => {
  const tenants = await User.find({ role: "tenant" });
  res.json(tenants);
});

router.post("/notify", async (req, res) => {
  const { tenantId, message } = req.body;
  const tenant = await User.findById(tenantId);
  tenant.notifications.push(message);
  await tenant.save();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: "Notification from Owner",
    text: message
  });

  await sendWhatsAppMessage(tenant.phoneNumber || "919000000000", message);
  res.send("Notification sent via email and WhatsApp");
});

module.exports = router;